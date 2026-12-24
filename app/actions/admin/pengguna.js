
"use server";

import "server-only";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const PATH = "/admin/pengguna";

function ambilData(formData) {
  const nama = String(formData.get("nama") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") || "");
  const status = String(formData.get("status") || "aktif");

  if (
    nama.length < 3 ||
    nama.length > 120 ||
    email.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !["aktif", "nonaktif"].includes(status)
  ) {
    return null;
  }

  return { nama, email, password, status };
}

function errorRedirect(url, error) {
  redirect(`${url}?error=${error}`);
}

// TAMBAH AKUN
export async function tambahPengguna(formData) {
  await requireRole("admin");

  const data = ambilData(formData);

  if (!data || data.password.length < 8) {
    errorRedirect(`${PATH}/tambah`, "invalid");
  }

  const [existing] = await pool.execute(
    "SELECT id FROM users WHERE email = ? LIMIT 1",
    [data.email]
  );

  if (existing.length) {
    errorRedirect(`${PATH}/tambah`, "duplicate");
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  try {
    await pool.execute(
      `INSERT INTO users
       (nama, email, password, role, status)
       VALUES (?, ?, ?, 'user', ?)`,
      [
        data.nama,
        data.email,
        passwordHash,
        data.status,
      ]
    );
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      errorRedirect(`${PATH}/tambah`, "duplicate");
    }

    throw error;
  }

  revalidatePath(PATH);

  redirect(`${PATH}?success=created`);
}

// EDIT AKUN
export async function updatePengguna(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const data = ambilData(formData);

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !data ||
    (data.password && data.password.length < 8)
  ) {
    redirect(PATH);
  }

  const [rows] = await pool.execute(
    "SELECT id FROM users WHERE id = ? AND role = 'user' LIMIT 1",
    [id]
  );

  if (!rows.length) redirect(PATH);

  const [duplicate] = await pool.execute(
    "SELECT id FROM users WHERE email = ? AND id != ? LIMIT 1",
    [data.email, id]
  );

  if (duplicate.length) {
    errorRedirect(`${PATH}/edit/${id}`, "duplicate");
  }

  try {
    if (data.password) {
      const passwordHash = await bcrypt.hash(data.password, 12);

      await pool.execute(
        `UPDATE users SET
          nama = ?,
          email = ?,
          password = ?,
          status = ?
         WHERE id = ? AND role = 'user'`,
        [
          data.nama,
          data.email,
          passwordHash,
          data.status,
          id,
        ]
      );
    } else {
      await pool.execute(
        `UPDATE users SET
          nama = ?,
          email = ?,
          status = ?
         WHERE id = ? AND role = 'user'`,
        [
          data.nama,
          data.email,
          data.status,
          id,
        ]
      );
    }
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      errorRedirect(`${PATH}/edit/${id}`, "duplicate");
    }

    throw error;
  }

  revalidatePath(PATH);
  revalidatePath(`${PATH}/detail/${id}`);

  redirect(`${PATH}?success=updated`);
}

// UBAH STATUS AKUN
export async function ubahStatusPengguna(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "");

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !["aktif", "nonaktif"].includes(status)
  ) {
    redirect(PATH);
  }

  const [rows] = await pool.execute(
    `SELECT id FROM users
     WHERE id = ? AND role = 'user'
     LIMIT 1`,
    [id]
  );

  if (!rows.length) redirect(PATH);

  await pool.execute(
    `UPDATE users
     SET status = ?
     WHERE id = ? AND role = 'user'`,
    [status, id]
  );

  revalidatePath(PATH);
  revalidatePath(`${PATH}/detail/${id}`);

  redirect(`${PATH}?success=status`);
}

// HAPUS AKUN
export async function hapusPengguna(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect(PATH);
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [users] = await connection.execute(
      `SELECT id FROM users
       WHERE id = ? AND role = 'user'
       FOR UPDATE`,
      [id]
    );

    if (!users.length) {
      await connection.rollback();
      redirect(PATH);
    }

    // Periksa riwayat penghuni.
    const [penghuni] = await connection.execute(
      `SELECT id FROM penghuni
       WHERE user_id = ?
       LIMIT 1`,
      [id]
    );

    if (penghuni.length) {
      await connection.rollback();
      errorRedirect(PATH, "has_history");
    }

    // Periksa riwayat pembayaran.
    const [pembayaran] = await connection.execute(
      `SELECT id FROM pembayaran
       WHERE user_id = ?
       LIMIT 1`,
      [id]
    );

    if (pembayaran.length) {
      await connection.rollback();
      errorRedirect(PATH, "has_payment");
    }

    await connection.execute(
      "DELETE FROM users WHERE id = ? AND role = 'user'",
      [id]
    );

    await connection.commit();
  } catch (error) {
    await connection.rollback();

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      errorRedirect(PATH, "has_history");
    }

    throw error;
  } finally {
    connection.release();
  }

  revalidatePath(PATH);

  redirect(`${PATH}?success=deleted`);
}
