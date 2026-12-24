"use server";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import fs from "fs/promises";
import path from "path";

const BASE_PATH = "/admin/metode-pembayaran";

async function uploadQRIS(file) {
  if (!file || file.size === 0) return null;

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Format gambar harus JPG, PNG, atau WEBP.");
  }

  if (file.size > 2 * 1024 * 1024) {
    throw new Error("Ukuran gambar maksimal 2 MB.");
  }

  const extension = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  }[file.type];

  const directory = path.join(process.cwd(), "public/uploads/qris");

  await fs.mkdir(directory, { recursive: true });

  const filename = `qris-${Date.now()}-${crypto.randomUUID()}${extension}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  await fs.writeFile(path.join(directory, filename), buffer);

  return `/uploads/qris/${filename}`;
}

async function hapusFileQRIS(url) {
  if (!url || !url.startsWith("/uploads/qris/")) return;

  const filename = path.basename(url);
  const filepath = path.join(
    process.cwd(),
    "public/uploads/qris",
    filename
  );

  await fs.unlink(filepath).catch(() => {});
}

function validasiMetode(formData) {
  const namaMetode = String(
    formData.get("nama_metode") || ""
  );

  const namaBank = String(
    formData.get("nama_bank") || ""
  ).trim();

  const nomorRekening = String(
    formData.get("nomor_rekening") || ""
  ).trim();

  const atasNama = String(
    formData.get("atas_nama") || ""
  ).trim();

  const instruksi = String(
    formData.get("instruksi") || ""
  ).trim();

  const status = String(
    formData.get("status") || "aktif"
  );

  if (!["transfer", "qris"].includes(namaMetode)) {
    throw new Error("Metode pembayaran tidak valid.");
  }

  if (!["aktif", "nonaktif"].includes(status)) {
    throw new Error("Status metode tidak valid.");
  }

  if (namaMetode === "transfer") {
    if (!namaBank || !nomorRekening || !atasNama) {
      throw new Error("Lengkapi informasi rekening bank.");
    }
  }

  return {
    namaMetode,
    namaBank: namaMetode === "transfer" ? namaBank : null,
    nomorRekening:
      namaMetode === "transfer" ? nomorRekening : null,
    atasNama: namaMetode === "transfer" ? atasNama : null,
    instruksi,
    status,
  };
}

export async function tambahMetodePembayaran(formData) {
  await requireRole("admin");

  let gambarQRIS = null;

  try {
    const data = validasiMetode(formData);

    if (data.namaMetode === "qris") {
      gambarQRIS = await uploadQRIS(formData.get("gambar_qris"));

      if (!gambarQRIS) {
        throw new Error("Gambar QRIS wajib diunggah.");
      }
    }

    await pool.execute(
      `INSERT INTO metode_pembayaran
       (nama_metode, nama_bank, nomor_rekening, atas_nama,
        gambar_qris, instruksi, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.namaMetode,
        data.namaBank,
        data.nomorRekening,
        data.atasNama,
        gambarQRIS,
        data.instruksi || null,
        data.status,
      ]
    );
  } catch (error) {
    if (gambarQRIS) await hapusFileQRIS(gambarQRIS);

    redirect(
      `${BASE_PATH}/tambah?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath(BASE_PATH);
  redirect(`${BASE_PATH}?success=Metode pembayaran berhasil ditambahkan`);
}

export async function updateMetodePembayaran(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect(`${BASE_PATH}?error=ID metode tidak valid`);
  }

  let gambarBaru = null;

  try {
    const data = validasiMetode(formData);

    const [rows] = await pool.execute(
      "SELECT * FROM metode_pembayaran WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      throw new Error("Metode pembayaran tidak ditemukan.");
    }

    const lama = rows[0];

    if (data.namaMetode === "qris") {
      gambarBaru = await uploadQRIS(formData.get("gambar_qris"));

      if (!gambarBaru && lama.nama_metode === "qris") {
        gambarBaru = lama.gambar_qris;
      }

      if (!gambarBaru) {
        throw new Error("Gambar QRIS wajib diunggah.");
      }
    }

    await pool.execute(
      `UPDATE metode_pembayaran SET
       nama_metode = ?,
       nama_bank = ?,
       nomor_rekening = ?,
       atas_nama = ?,
       gambar_qris = ?,
       instruksi = ?,
       status = ?
       WHERE id = ?`,
      [
        data.namaMetode,
        data.namaBank,
        data.nomorRekening,
        data.atasNama,
        gambarBaru,
        data.instruksi || null,
        data.status,
        id,
      ]
    );

    if (
      lama.gambar_qris &&
      lama.gambar_qris !== gambarBaru
    ) {
      await hapusFileQRIS(lama.gambar_qris);
    }
  } catch (error) {
    if (gambarBaru && gambarBaru !== undefined) {
      const [current] = await pool.execute(
        "SELECT gambar_qris FROM metode_pembayaran WHERE id = ?",
        [id]
      );

      if (current.length && current[0].gambar_qris !== gambarBaru) {
        await hapusFileQRIS(gambarBaru);
      }
    }

    redirect(
      `/admin/metode-pembayaran/edit/${id}?error=${encodeURIComponent(error.message)}`
    );
  }

  revalidatePath(BASE_PATH);
  redirect(`${BASE_PATH}?success=Metode pembayaran berhasil diperbarui`);
}

export async function hapusMetodePembayaran(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect(`${BASE_PATH}?error=ID tidak valid`);
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      "SELECT * FROM metode_pembayaran WHERE id = ? FOR UPDATE",
      [id]
    );

    if (!rows.length) {
      throw new Error("Metode pembayaran tidak ditemukan.");
    }

    const [used] = await connection.execute(
      "SELECT COUNT(*) AS total FROM pembayaran WHERE metode_id = ?",
      [id]
    );

    if (Number(used[0].total) > 0) {
      throw new Error(
        "Metode tidak dapat dihapus karena sudah memiliki riwayat pembayaran. Nonaktifkan saja."
      );
    }

    await connection.execute(
      "DELETE FROM metode_pembayaran WHERE id = ?",
      [id]
    );

    await connection.commit();

    await hapusFileQRIS(rows[0].gambar_qris);
  } catch (error) {
    await connection.rollback();

    connection.release();

    redirect(
      `${BASE_PATH}?error=${encodeURIComponent(error.message)}`
    );
  }

  connection.release();

  revalidatePath(BASE_PATH);

  redirect(`${BASE_PATH}?success=Metode pembayaran berhasil dihapus`);
}