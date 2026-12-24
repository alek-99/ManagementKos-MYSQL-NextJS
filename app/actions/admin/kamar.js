
"use server";

import "server-only";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const PATH = "/admin/kamar";

function nilai(formData, key) {
  return String(formData.get(key) || "").trim();
}

function validasi(formData) {
  const nomor = nilai(formData, "nomor_kamar");
  const nama = nilai(formData, "nama_kamar");
  const harga = Number(formData.get("harga_bulanan"));
  const fasilitas = nilai(formData, "fasilitas");
  const status = nilai(formData, "status");

  if (!nomor || !Number.isFinite(harga) || harga <= 0) {
    return null;
  }

  if (!["tersedia", "terisi", "perbaikan"].includes(status)) {
    return null;
  }

  return {
    nomor,
    nama: nama || null,
    harga,
    fasilitas: fasilitas || null,
    status,
  };
}

export async function tambahKamar(formData) {
  await requireRole("admin");

  const data = validasi(formData);

  if (!data) {
    redirect(`${PATH}/tambah?error=invalid`);
  }

  try {
    await pool.execute(
      `INSERT INTO kamar
       (nomor_kamar, nama_kamar, harga_bulanan, fasilitas, status)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.nomor,
        data.nama,
        data.harga,
        data.fasilitas,
        data.status,
      ]
    );
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      redirect(`${PATH}/tambah?error=duplicate`);
    }

    throw error;
  }

  revalidatePath(PATH);
  redirect(`${PATH}?success=created`);
}

export async function updateKamar(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const data = validasi(formData);

  if (!Number.isSafeInteger(id) || id <= 0 || !data) {
    redirect(PATH);
  }

  try {
    const [rows] = await pool.execute(
      "SELECT id FROM kamar WHERE id = ?",
      [id]
    );

    if (!rows.length) redirect(PATH);

    await pool.execute(
      `UPDATE kamar SET
        nomor_kamar = ?,
        nama_kamar = ?,
        harga_bulanan = ?,
        fasilitas = ?,
        status = ?
       WHERE id = ?`,
      [
        data.nomor,
        data.nama,
        data.harga,
        data.fasilitas,
        data.status,
        id,
      ]
    );
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      redirect(`${PATH}/edit/${id}?error=duplicate`);
    }

    throw error;
  }

  revalidatePath(PATH);
  redirect(`${PATH}?success=updated`);
}

export async function ubahStatusKamar(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const status = nilai(formData, "status");

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !["tersedia", "terisi", "perbaikan"].includes(status)
  ) {
    redirect(PATH);
  }

  // Jangan mengubah status kamar menjadi tersedia/perbaikan
  // apabila masih memiliki penghuni aktif.
  const [kamar] = await pool.execute(
    "SELECT id FROM kamar WHERE id = ?",
    [id]
  );

  if (!kamar.length) redirect(PATH);

  const [penghuni] = await pool.execute(
    "SELECT id FROM penghuni WHERE kamar_id = ? AND status = 'aktif'",
    [id]
  );

  if (penghuni.length && status !== "terisi") {
    redirect(`${PATH}?error=occupied`);
  }

  await pool.execute(
    "UPDATE kamar SET status = ? WHERE id = ?",
    [status, id]
  );

  revalidatePath(PATH);
  redirect(`${PATH}?success=status`);
}

export async function hapusKamar(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) redirect(PATH);

  const [rows] = await pool.execute(
    "SELECT id FROM kamar WHERE id = ?",
    [id]
  );

  if (!rows.length) redirect(PATH);

  try {
    // FK akan mencegah penghapusan kamar yang masih
    // memiliki riwayat penghuni.
    await pool.execute("DELETE FROM kamar WHERE id = ?", [id]);
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      redirect(`${PATH}?error=has_history`);
    }

    throw error;
  }

  revalidatePath(PATH);
  redirect(`${PATH}?success=deleted`);
}
