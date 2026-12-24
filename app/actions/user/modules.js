
"use server";

import "server-only";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const USER_PATH = "/user";

function validId(value) {
  return /^\d+$/.test(String(value)) && Number(value) > 0;
}

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value));
}

// ======================================================
// INFORMASI KAMAR
// ======================================================

export async function getUserRoom() {
  const session = await requireRole("user");

  const [rows] = await pool.execute(
    `
    SELECT
      p.id AS penghuni_id,
      p.no_hp,
      p.alamat,
      p.tanggal_masuk,
      p.tanggal_keluar,
      p.status AS status_penghuni,
      k.id AS kamar_id,
      k.nomor_kamar,
      k.nama_kamar,
      k.harga_bulanan,
      k.fasilitas,
      k.status AS status_kamar
    FROM penghuni p
    INNER JOIN kamar k ON k.id = p.kamar_id
    WHERE p.user_id = ?
    ORDER BY
      CASE WHEN p.status = 'aktif' THEN 0 ELSE 1 END,
      p.id DESC
    LIMIT 1
    `,
    [session.id]
  );

  return rows[0] || null;
}

// ======================================================
// TAGIHAN
// ======================================================

export async function getUserBills(filters = {}) {
  const session = await requireRole("user");

  const conditions = ["p.user_id = ?"];
  const params = [session.id];

  if (filters.status && [
    "belum_bayar",
    "menunggu_verifikasi",
    "lunas",
    "terlambat",
  ].includes(filters.status)) {
    conditions.push("t.status = ?");
    params.push(filters.status);
  }

  if (
    filters.bulan &&
    Number.isInteger(Number(filters.bulan)) &&
    Number(filters.bulan) >= 1 &&
    Number(filters.bulan) <= 12
  ) {
    conditions.push("t.bulan = ?");
    params.push(Number(filters.bulan));
  }

  if (
    filters.tahun &&
    /^\d{4}$/.test(String(filters.tahun))
  ) {
    conditions.push("t.tahun = ?");
    params.push(String(filters.tahun));
  }

  const [rows] = await pool.execute(
    `
    SELECT
      t.id,
      t.kode_tagihan,
      t.bulan,
      t.tahun,
      t.tanggal_tagihan,
      t.jatuh_tempo,
      t.jumlah_tagihan,
      t.status,
      t.keterangan,
      CASE
        WHEN t.status IN ('belum_bayar', 'menunggu_verifikasi')
          AND t.jatuh_tempo < CURDATE()
        THEN 1
        ELSE 0
      END AS is_terlambat
    FROM tagihan t
    INNER JOIN penghuni p ON p.id = t.penghuni_id
    WHERE ${conditions.join(" AND ")}
    ORDER BY t.tahun DESC, t.bulan DESC
    `,
    params
  );

  return rows;
}

export async function getUserBillDetail(id) {
  const session = await requireRole("user");

  if (!validId(id)) return null;

  const [rows] = await pool.execute(
    `
    SELECT
      t.*,
      p.id AS penghuni_id,
      p.user_id,
      k.nomor_kamar,
      k.nama_kamar
    FROM tagihan t
    INNER JOIN penghuni p ON p.id = t.penghuni_id
    LEFT JOIN kamar k ON k.id = p.kamar_id
    WHERE t.id = ?
      AND p.user_id = ?
    LIMIT 1
    `,
    [id, session.id]
  );

  return rows[0] || null;
}

// ======================================================
// METODE PEMBAYARAN
// ======================================================

export async function getActivePaymentMethods() {
  await requireRole("user");

  const [rows] = await pool.execute(
    `
    SELECT
      id,
      nama_metode,
      nama_bank,
      nomor_rekening,
      atas_nama,
      gambar_qris,
      instruksi
    FROM metode_pembayaran
    WHERE status = 'aktif'
    ORDER BY id DESC
    `
  );

  return rows;
}

// ======================================================
// PEMBAYARAN
// ======================================================


export async function submitUserPayment(formData) {
  const session = await requireRole("user");

  const tagihanId = formData.get("tagihan_id");
  const metodeId = formData.get("metode_id");
  const catatan = String(formData.get("catatan") || "").trim();
  const bukti = formData.get("bukti_transfer");

  // Validasi input
  if (!validId(tagihanId) || !validId(metodeId)) {
    return {
      success: false,
      message: "Tagihan atau metode pembayaran tidak valid.",
    };
  }

  if (catatan.length > 2000) {
    return {
      success: false,
      message: "Catatan maksimal 2000 karakter.",
    };
  }

  if (!(bukti instanceof File) || bukti.size === 0) {
    return {
      success: false,
      message: "Silakan unggah bukti pembayaran.",
    };
  }

  if (bukti.size > 5 * 1024 * 1024) {
    return {
      success: false,
      message: "Ukuran bukti pembayaran maksimal 5 MB.",
    };
  }

  const allowedTypes = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  };

  const extension = allowedTypes[bukti.type];

  if (!extension) {
    return {
      success: false,
      message: "Bukti harus berupa JPG, PNG, atau WEBP.",
    };
  }

  const connection = await pool.getConnection();
  let savedFile = null;
  let transactionStarted = false;

  try {
    await connection.beginTransaction();
    transactionStarted = true;

    // 1. Periksa kepemilikan dan kunci tagihan
    const [bills] = await connection.execute(
      `
      SELECT
        t.id,
        t.jumlah_tagihan,
        t.status
      FROM tagihan t
      INNER JOIN penghuni p ON p.id = t.penghuni_id
      WHERE t.id = ?
        AND p.user_id = ?
      FOR UPDATE
      `,
      [tagihanId, session.id]
    );

    if (!bills.length) {
      await connection.rollback();
      transactionStarted = false;

      return {
        success: false,
        message: "Tagihan tidak ditemukan.",
      };
    }

    const bill = bills[0];

    if (!["belum_bayar", "terlambat"].includes(bill.status)) {
      await connection.rollback();
      transactionStarted = false;

      return {
        success: false,
        message: "Tagihan ini tidak dapat dibayar saat ini.",
      };
    }

    // 2. Periksa metode pembayaran
    const [methods] = await connection.execute(
      `
      SELECT id
      FROM metode_pembayaran
      WHERE id = ?
        AND status = 'aktif'
      LIMIT 1
      `,
      [metodeId]
    );

    if (!methods.length) {
      await connection.rollback();
      transactionStarted = false;

      return {
        success: false,
        message: "Metode pembayaran tidak tersedia.",
      };
    }

    // 3. Cegah pembayaran ganda yang masih menunggu
    const [pending] = await connection.execute(
      `
      SELECT id
      FROM pembayaran
      WHERE tagihan_id = ?
        AND status = 'menunggu'
      LIMIT 1
      `,
      [tagihanId]
    );

    if (pending.length) {
      await connection.rollback();
      transactionStarted = false;

      return {
        success: false,
        message: "Pembayaran tagihan ini masih menunggu verifikasi.",
      };
    }

    // 4. Upload bukti pembayaran
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "bukti-pembayaran"
    );

    await mkdir(uploadDir, { recursive: true });

    const filename = `${randomUUID()}${extension}`;

    savedFile = path.join(uploadDir, filename);

    const bytes = Buffer.from(await bukti.arrayBuffer());

    await writeFile(savedFile, bytes, { flag: "wx" });

    const publicPath = `/uploads/bukti-pembayaran/${filename}`;

    // 5. Simpan pembayaran
    const [paymentResult] = await connection.execute(
      `
      INSERT INTO pembayaran (
        tagihan_id,
        metode_id,
        user_id,
        jumlah_bayar,
        tanggal_bayar,
        bukti_transfer,
        catatan,
        status
      )
      VALUES (?, ?, ?, ?, NOW(), ?, ?, 'menunggu')
      `,
      [
        tagihanId,
        metodeId,
        session.id,
        bill.jumlah_tagihan,
        publicPath,
        catatan || null,
      ]
    );

    const pembayaranId = paymentResult.insertId;

    // 6. Ubah status tagihan
    await connection.execute(
      `
      UPDATE tagihan
      SET status = 'menunggu_verifikasi'
      WHERE id = ?
      `,
      [tagihanId]
    );

    // 7. Buat notifikasi untuk semua admin aktif
    const pesanNotifikasi =
      `${session.nama} telah mengirim bukti pembayaran ` +
      `tagihan. Silakan periksa dan lakukan verifikasi pembayaran.`;

    await connection.execute(
      `
      INSERT INTO notifikasi (
        user_id,
        pengirim_id,
        tipe,
        judul,
        pesan,
        referensi_tipe,
        referensi_id,
        status,
        created_at
      )
      SELECT
        u.id,
        ?,
        'pembayaran_baru',
        'Pembayaran Baru',
        ?,
        'pembayaran',
        ?,
        'belum_dibaca',
        NOW()
      FROM users u
      WHERE u.role = 'admin'
        AND u.status = 'aktif'
      `,
      [
        session.id,
        pesanNotifikasi,
        pembayaranId,
      ]
    );

    // 8. Commit seluruh proses
    await connection.commit();
    transactionStarted = false;

    // 9. Refresh halaman user dan admin
    revalidatePath("/user/dashboard");
    revalidatePath("/user/tagihan");
    revalidatePath("/user/pembayaran");
    revalidatePath("/user/riwayat-pembayaran");

    revalidatePath("/admin/notifikasi");
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/pembayaran");

    return {
      success: true,
      message:
        "Pembayaran berhasil dikirim dan menunggu verifikasi admin.",
    };

  } catch (error) {
    if (transactionStarted) {
      await connection.rollback().catch(() => {});
    }

    // Hapus file apabila transaksi gagal
    if (savedFile) {
      const { unlink } = await import("fs/promises");
      await unlink(savedFile).catch(() => {});
    }

    console.error("Submit payment error:", error);

    return {
      success: false,
      message: "Terjadi kesalahan saat memproses pembayaran.",
    };

  } finally {
    connection.release();
  }
}


// ======================================================
// RIWAYAT PEMBAYARAN
// ======================================================

export async function getUserPaymentHistory() {
  const session = await requireRole("user");

  const [rows] = await pool.execute(
    `
    SELECT
      p.id,
      p.jumlah_bayar,
      p.tanggal_bayar,
      p.bukti_transfer,
      p.catatan,
      p.status,
      p.tanggal_verifikasi,
      p.catatan_admin,
      mp.nama_metode,
      mp.nama_bank,
      t.kode_tagihan,
      t.bulan,
      t.tahun
    FROM pembayaran p
    INNER JOIN tagihan t ON t.id = p.tagihan_id
    LEFT JOIN metode_pembayaran mp ON mp.id = p.metode_id
    WHERE p.user_id = ?
    ORDER BY p.tanggal_bayar DESC
    `,
    [session.id]
  );

  return rows;
}

// ======================================================
// PROFIL
// ======================================================

export async function getUserProfile() {
  const session = await requireRole("user");

  const [rows] = await pool.execute(
    `
    SELECT
      u.id,
      u.nama,
      u.email,
      u.role,
      u.status AS status_akun,
      u.created_at,
      p.id AS penghuni_id,
      p.no_hp,
      p.alamat,
      p.tanggal_masuk,
      p.tanggal_keluar,
      p.status AS status_penghuni,
      k.nomor_kamar,
      k.nama_kamar
    FROM users u
    LEFT JOIN penghuni p ON p.user_id = u.id
    LEFT JOIN kamar k ON k.id = p.kamar_id
    WHERE u.id = ?
    ORDER BY p.id DESC
    LIMIT 1
    `,
    [session.id]
  );

  return rows[0] || null;
}

export async function updateUserProfile(formData) {
  const session = await requireRole("user");

  const nama = String(formData.get("nama") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const noHp = String(formData.get("no_hp") || "").trim();
  const alamat = String(formData.get("alamat") || "").trim();

  if (nama.length < 3 || nama.length > 120) {
    return {
      success: false,
      message: "Nama harus terdiri dari 3-120 karakter.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
    return {
      success: false,
      message: "Format email tidak valid.",
    };
  }

  if (noHp.length > 20 || (noHp && !/^[0-9+()\-\s]+$/.test(noHp))) {
    return {
      success: false,
      message: "Nomor HP tidak valid.",
    };
  }

  if (alamat.length > 5000) {
    return {
      success: false,
      message: "Alamat terlalu panjang.",
    };
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [existing] = await connection.execute(
      `
      SELECT id
      FROM users
      WHERE email = ?
        AND id <> ?
      LIMIT 1
      `,
      [email, session.id]
    );

    if (existing.length) {
      await connection.rollback();

      return {
        success: false,
        message: "Email sudah digunakan akun lain.",
      };
    }

    await connection.execute(
      `
      UPDATE users
      SET nama = ?, email = ?
      WHERE id = ?
      `,
      [nama, email, session.id]
    );

    await connection.execute(
      `
      UPDATE penghuni
      SET no_hp = ?, alamat = ?
      WHERE user_id = ?
        AND status = 'aktif'
      `,
      [noHp || null, alamat || null, session.id]
    );

    await connection.commit();

    revalidatePath("/user/profil");
    revalidatePath("/user/dashboard");

    return {
      success: true,
      message: "Profil berhasil diperbarui. Silakan login ulang untuk memperbarui informasi sesi.",
    };
  } catch (error) {
    await connection.rollback();

    console.error("Update profile error:", error);

    return {
      success: false,
      message: "Gagal memperbarui profil.",
    };
  } finally {
    connection.release();
  }
}

// ======================================================
// NOTIFIKASI
// ======================================================

export async function getUserNotifications() {
  const session = await requireRole("user");

  const [rows] = await pool.execute(
    `
    SELECT
      id,
      pengirim_id,
      tipe,
      judul,
      pesan,
      referensi_tipe,
      referensi_id,
      status,
      dibaca_pada,
      created_at
    FROM notifikasi
    WHERE user_id = ?
    ORDER BY created_at DESC
    `,
    [session.id]
  );

  return rows;
}

export async function markNotificationRead(id) {
  const session = await requireRole("user");

  if (!validId(id)) return;

  await pool.execute(
    `
    UPDATE notifikasi
    SET status = 'dibaca',
        dibaca_pada = NOW()
    WHERE id = ?
      AND user_id = ?
    `,
    [id, session.id]
  );

  revalidatePath("/user/notifikasi");
  revalidatePath("/user/dashboard");
}

export async function markAllNotificationsRead() {
  const session = await requireRole("user");

  await pool.execute(
    `
    UPDATE notifikasi
    SET status = 'dibaca',
        dibaca_pada = NOW()
    WHERE user_id = ?
      AND status = 'belum_dibaca'
    `,
    [session.id]
  );

  revalidatePath("/user/notifikasi");
  revalidatePath("/user/dashboard");
}
