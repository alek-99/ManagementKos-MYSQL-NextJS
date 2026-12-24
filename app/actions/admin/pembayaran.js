"use server";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const BASE_PATH = "/admin/pembayaran";

export async function setujuiPembayaran(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect(`${BASE_PATH}?error=ID pembayaran tidak valid`);
  }

  const admin = await requireRole("admin");
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // Kunci pembayaran agar tidak diverifikasi dua kali.
    const [payments] = await connection.execute(
      `SELECT *
       FROM pembayaran
       WHERE id = ?
       FOR UPDATE`,
      [id]
    );

    if (!payments.length) {
      throw new Error("Pembayaran tidak ditemukan.");
    }

    const pembayaran = payments[0];

    if (pembayaran.status !== "menunggu") {
      throw new Error("Pembayaran sudah pernah diverifikasi.");
    }

    // Kunci tagihan.
    const [bills] = await connection.execute(
      `SELECT *
       FROM tagihan
       WHERE id = ?
       FOR UPDATE`,
      [pembayaran.tagihan_id]
    );

    if (!bills.length) {
      throw new Error("Tagihan tidak ditemukan.");
    }

    const tagihan = bills[0];

    if (tagihan.status === "lunas") {
      throw new Error("Tagihan sudah lunas.");
    }

    // Skema ini belum mendukung pembayaran cicilan.
    // Nominal pembayaran harus sama dengan nominal tagihan.
    if (
      Number(pembayaran.jumlah_bayar) !==
      Number(tagihan.jumlah_tagihan)
    ) {
      throw new Error(
        "Nominal pembayaran tidak sesuai dengan jumlah tagihan."
      );
    }

    await connection.execute(
      `UPDATE pembayaran
       SET status = 'disetujui',
           diverifikasi_oleh = ?,
           tanggal_verifikasi = NOW(),
           catatan_admin = NULL
       WHERE id = ? AND status = 'menunggu'`,
      [admin.id, id]
    );

    await connection.execute(
      `UPDATE tagihan
       SET status = 'lunas'
       WHERE id = ?`,
      [tagihan.id]
    );

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    connection.release();

    redirect(
      `${BASE_PATH}/detail/${id}?error=${encodeURIComponent(error.message)}`
    );
  }

  connection.release();

  revalidatePath(BASE_PATH);
  revalidatePath(`/admin/pembayaran/detail/${id}`);
  revalidatePath("/admin/tagihan");

  redirect(
    `${BASE_PATH}/detail/${id}?success=Pembayaran berhasil disetujui`
  );
}

export async function tolakPembayaran(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const alasan = String(formData.get("catatan_admin") || "").trim();

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect(`${BASE_PATH}?error=ID pembayaran tidak valid`);
  }

  if (alasan.length < 5 || alasan.length > 1000) {
    redirect(
      `${BASE_PATH}/detail/${id}?error=Alasan penolakan wajib diisi minimal 5 karakter dan maksimal 1000 karakter`
    );
  }

  const admin = await requireRole("admin");
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT *
       FROM pembayaran
       WHERE id = ?
       FOR UPDATE`,
      [id]
    );

    if (!rows.length) {
      throw new Error("Pembayaran tidak ditemukan.");
    }

    if (rows[0].status !== "menunggu") {
      throw new Error("Pembayaran sudah pernah diverifikasi.");
    }

    await connection.execute(
      `UPDATE pembayaran
       SET status = 'ditolak',
           diverifikasi_oleh = ?,
           tanggal_verifikasi = NOW(),
           catatan_admin = ?
       WHERE id = ? AND status = 'menunggu'`,
      [admin.id, alasan, id]
    );

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    connection.release();

    redirect(
      `${BASE_PATH}/detail/${id}?error=${encodeURIComponent(error.message)}`
    );
  }

  connection.release();

  revalidatePath(BASE_PATH);
  revalidatePath(`/admin/pembayaran/detail/${id}`);

  redirect(
    `${BASE_PATH}/detail/${id}?success=Pembayaran berhasil ditolak`
  );
}   