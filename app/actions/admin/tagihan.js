
"use server";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";

const PATH = "/admin/tagihan";

function validId(id) {
  return /^\d+$/.test(String(id)) && Number(id) > 0;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
    return false;
  }

  const date = new Date(`${value}T00:00:00`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function validAmount(value) {
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 && amount <= 999999999999;
}

function refresh() {
  revalidatePath(PATH);
  revalidatePath("/admin/dashboard");
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value));
}

const NAMA_BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/**
 * GENERATE TAGIHAN + NOTIFIKASI PENGHUNI
 */
export async function generateTagihan(formData) {
  const admin = await requireRole("admin");

  const bulan = Number(formData.get("bulan"));
  const tahun = Number(formData.get("tahun"));
  const tanggalTagihan = String(
    formData.get("tanggal_tagihan") || ""
  );
  const jatuhTempo = String(
    formData.get("jatuh_tempo") || ""
  );
  const keterangan = String(
    formData.get("keterangan") || ""
  ).trim();

  if (
    !Number.isInteger(bulan) ||
    bulan < 1 ||
    bulan > 12 ||
    !Number.isInteger(tahun) ||
    tahun < 2020 ||
    tahun > 2100 ||
    !validDate(tanggalTagihan) ||
    !validDate(jatuhTempo) ||
    jatuhTempo < tanggalTagihan
  ) {
    return {
      error: "Data periode atau tanggal tagihan tidak valid.",
    };
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // 1. Ambil seluruh penghuni aktif
    const [penghuniList] = await connection.execute(
      `SELECT
          p.id AS penghuni_id,
          p.user_id,
          u.nama AS nama_penghuni,
          k.harga_bulanan
       FROM penghuni p
       INNER JOIN kamar k ON k.id = p.kamar_id
       INNER JOIN users u ON u.id = p.user_id
       WHERE p.status = 'aktif'
         AND u.status = 'aktif'
       ORDER BY p.id ASC`
    );

    let totalTagihan = 0;
    let totalNotifikasi = 0;
    let totalDilewati = 0;

    const periode = `${NAMA_BULAN[bulan - 1]} ${tahun}`;

    // 2. Generate tagihan untuk setiap penghuni
    for (const penghuni of penghuniList) {
      const kodeTagihan = [
        "TAG",
        tanggalTagihan.replaceAll("-", ""),
        String(penghuni.penghuni_id).padStart(6, "0"),
        String(bulan).padStart(2, "0"),
        tahun,
      ].join("-");

      const [result] = await connection.execute(
        `INSERT IGNORE INTO tagihan (
            penghuni_id,
            kode_tagihan,
            bulan,
            tahun,
            tanggal_tagihan,
            jatuh_tempo,
            jumlah_tagihan,
            status,
            keterangan
         ) VALUES (?, ?, ?, ?, ?, ?, ?, 'belum_bayar', ?)`,
        [
          penghuni.penghuni_id,
          kodeTagihan,
          bulan,
          tahun,
          tanggalTagihan,
          jatuhTempo,
          penghuni.harga_bulanan,
          keterangan || null,
        ]
      );

      // 3. Jika tagihan sudah ada, lewati.
      if (result.affectedRows === 0) {
        totalDilewati++;
        continue;
      }

      totalTagihan++;

      // 4. Ambil ID tagihan yang baru dibuat.
      const tagihanId = result.insertId;

      // 5. Buat notifikasi untuk penghuni.
      const pesan =
        `Halo ${penghuni.nama_penghuni}, ` +
        `tagihan kos periode ${periode} telah diterbitkan. ` +
        `Total tagihan: ${formatRupiah(penghuni.harga_bulanan)}. ` +
        `Jatuh tempo pembayaran: ${jatuhTempo}. ` +
        `Silakan segera melakukan pembayaran melalui aplikasi Management Kos.`;

      await connection.execute(
        `INSERT INTO notifikasi (
            user_id,
            pengirim_id,
            tipe,
            judul,
            pesan,
            referensi_tipe,
            referensi_id,
            status
         ) VALUES (?, ?, 'tagihan_baru', ?, ?, 'tagihan', ?, 'belum_dibaca')`,
        [
          penghuni.user_id,
          admin.id,
          `Tagihan Kos ${periode}`,
          pesan,
          tagihanId,
        ]
      );

      totalNotifikasi++;
    }

    // 6. Simpan seluruh perubahan.
    await connection.commit();

    // 7. Refresh halaman admin.
    refresh();

    return {
      success:
        `Berhasil membuat ${totalTagihan} tagihan baru. ` +
        `${totalNotifikasi} notifikasi berhasil dikirim kepada penghuni. ` +
        `${totalDilewati} tagihan dilewati karena sudah tersedia.`,
      totalTagihan,
      totalNotifikasi,
      totalDilewati,
    };
  } catch (error) {
    await connection.rollback();

    console.error("Generate tagihan:", error);

    return {
      error: "Gagal membuat tagihan dan notifikasi. Silakan coba kembali.",
    };
  } finally {
    connection.release();
  }
}

/**
 * UPDATE TAGIHAN
 */
export async function updateTagihan(id, formData) {
  await requireRole("admin");

  if (!validId(id)) {
    return { error: "ID tagihan tidak valid." };
  }

  const tanggalTagihan = String(
    formData.get("tanggal_tagihan") || ""
  );
  const jatuhTempo = String(
    formData.get("jatuh_tempo") || ""
  );
  const jumlah = String(
    formData.get("jumlah_tagihan") || ""
  );
  const keterangan = String(
    formData.get("keterangan") || ""
  ).trim();

  if (
    !validDate(tanggalTagihan) ||
    !validDate(jatuhTempo) ||
    jatuhTempo < tanggalTagihan ||
    !validAmount(jumlah)
  ) {
    return { error: "Periksa kembali data tagihan." };
  }

  try {
    const [result] = await pool.execute(
      `UPDATE tagihan
       SET tanggal_tagihan = ?,
           jatuh_tempo = ?,
           jumlah_tagihan = ?,
           keterangan = ?
       WHERE id = ?
         AND status NOT IN ('lunas', 'menunggu_verifikasi')`,
      [
        tanggalTagihan,
        jatuhTempo,
        Number(jumlah),
        keterangan || null,
        Number(id),
      ]
    );

    if (!result.affectedRows) {
      return {
        error:
          "Tagihan tidak ditemukan atau tidak dapat diedit karena sedang dalam proses pembayaran.",
      };
    }

    refresh();

    return {
      success: "Tagihan berhasil diperbarui.",
    };
  } catch (error) {
    console.error("Update tagihan:", error);

    return {
      error: "Gagal memperbarui tagihan.",
    };
  }
}

/**
 * UPDATE STATUS TAGIHAN
 */
export async function updateStatusTagihan(id, status) {
  await requireRole("admin");

  if (
    !validId(id) ||
    !["belum_bayar", "terlambat"].includes(status)
  ) {
    return {
      error: "Status atau ID tagihan tidak valid.",
    };
  }

  try {
    const [result] = await pool.execute(
      `UPDATE tagihan
       SET status = ?
       WHERE id = ?
         AND status IN ('belum_bayar', 'terlambat')`,
      [status, Number(id)]
    );

    if (!result.affectedRows) {
      return {
        error: "Tagihan tidak ditemukan atau status tidak dapat diubah.",
      };
    }

    refresh();

    return {
      success: "Status tagihan berhasil diperbarui.",
    };
  } catch (error) {
    console.error("Update status:", error);

    return {
      error: "Gagal mengubah status tagihan.",
    };
  }
}

/**
 * DELETE TAGIHAN
 */
export async function deleteTagihan(id) {
  await requireRole("admin");

  if (!validId(id)) {
    return {
      error: "ID tagihan tidak valid.",
    };
  }

  try {
    const [result] = await pool.execute(
      `DELETE FROM tagihan
       WHERE id = ?
         AND status IN ('belum_bayar', 'terlambat')
         AND NOT EXISTS (
           SELECT 1
           FROM pembayaran
           WHERE pembayaran.tagihan_id = tagihan.id
         )`,
      [Number(id)]
    );

    if (!result.affectedRows) {
      return {
        error:
          "Tagihan tidak ditemukan, sudah memiliki pembayaran, atau tidak dapat dihapus.",
      };
    }

    refresh();

    return {
      success: "Tagihan berhasil dihapus.",
    };
  } catch (error) {
    console.error("Delete tagihan:", error);

    return {
      error: "Gagal menghapus tagihan.",
    };
  }
}
