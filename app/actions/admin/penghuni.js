
"use server";

import "server-only";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const PATH = "/admin/penghuni";
const KAMAR_PATH = "/admin/kamar";

function getData(formData) {
  const user_id = Number(formData.get("user_id"));
  const kamar_id = Number(formData.get("kamar_id"));
  const no_hp = String(formData.get("no_hp") || "").trim();
  const alamat = String(formData.get("alamat") || "").trim();
  const tanggal_masuk = String(formData.get("tanggal_masuk") || "");
  const tanggal_keluar = String(formData.get("tanggal_keluar") || "").trim() || null;
  const status = String(formData.get("status") || "aktif");

  if (
    !Number.isSafeInteger(user_id) ||
    user_id <= 0 ||
    !Number.isSafeInteger(kamar_id) ||
    kamar_id <= 0 ||
    !tanggal_masuk ||
    !["aktif", "keluar"].includes(status)
  ) {
    return null;
  }

  if (tanggal_keluar && tanggal_keluar < tanggal_masuk) {
    return null;
  }

  if (status === "keluar" && !tanggal_keluar) {
    return null;
  }

  return {
    user_id,
    kamar_id,
    no_hp: no_hp || null,
    alamat: alamat || null,
    tanggal_masuk,
    tanggal_keluar: status === "aktif" ? null : tanggal_keluar,
    status,
  };
}


async function sinkronkanKamar(connection, kamarIds) {
  const ids = [...new Set(kamarIds.filter(Boolean))];

  for (const id of ids) {
    const [rows] = await connection.execute(
      `SELECT
         k.status,
         (
           SELECT COUNT(*)
           FROM penghuni p
           WHERE p.kamar_id = k.id
             AND p.status = 'aktif'
         ) AS total
       FROM kamar k
       WHERE k.id = ?
       FOR UPDATE`,
      [id]
    );

    if (!rows.length) continue;

    let status = rows[0].status;

    if (Number(rows[0].total) > 0) {
      status = "terisi";
    } else if (status === "terisi") {
      status = "tersedia";
    }

    await connection.execute(
      "UPDATE kamar SET status = ? WHERE id = ?",
      [status, id]
    );
  }
}


export async function tambahPenghuni(formData) {
  await requireRole("admin");

  const data = getData(formData);

  if (!data || data.status !== "aktif") {
    redirect(`${PATH}/tambah?error=invalid`);
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // Kunci akun dan kamar untuk mencegah pendaftaran ganda.
    const [users] = await connection.execute(
      `SELECT id FROM users
       WHERE id = ? AND role = 'user' AND status = 'aktif'
       FOR UPDATE`,
      [data.user_id]
    );

    if (!users.length) {
      await connection.rollback();
      redirect(`${PATH}/tambah?error=user`);
    }

    const [existing] = await connection.execute(
      `SELECT id FROM penghuni
       WHERE user_id = ? AND status = 'aktif'
       LIMIT 1 FOR UPDATE`,
      [data.user_id]
    );

    if (existing.length) {
      await connection.rollback();
      redirect(`${PATH}/tambah?error=registered`);
    }

    const [kamar] = await connection.execute(
      `SELECT id, status FROM kamar
       WHERE id = ? FOR UPDATE`,
      [data.kamar_id]
    );

    if (!kamar.length || kamar[0].status !== "tersedia") {
      await connection.rollback();
      redirect(`${PATH}/tambah?error=kamar`);
    }

    await connection.execute(
      `INSERT INTO penghuni
       (user_id, kamar_id, no_hp, alamat, tanggal_masuk, tanggal_keluar, status)
       VALUES (?, ?, ?, ?, ?, NULL, 'aktif')`,
      [
        data.user_id,
        data.kamar_id,
        data.no_hp,
        data.alamat,
        data.tanggal_masuk,
      ]
    );

    await sinkronkanKamar(connection, [data.kamar_id]);

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath(PATH);
  revalidatePath(KAMAR_PATH);

  redirect(`${PATH}?success=created`);
}

export async function updatePenghuni(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const data = getData(formData);

  if (!Number.isSafeInteger(id) || id <= 0 || !data) {
    redirect(PATH);
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [currentRows] = await connection.execute(
      `SELECT * FROM penghuni WHERE id = ? FOR UPDATE`,
      [id]
    );

    if (!currentRows.length) {
      await connection.rollback();
      redirect(PATH);
    }

    const current = currentRows[0];

    if (data.status === "aktif") {
      const [userRows] = await connection.execute(
        `SELECT id FROM users
         WHERE id = ? AND role = 'user' AND status = 'aktif'
         FOR UPDATE`,
        [data.user_id]
      );

      if (!userRows.length) {
        await connection.rollback();
        redirect(`${PATH}/edit/${id}?error=user`);
      }

      const [duplicate] = await connection.execute(
        `SELECT id FROM penghuni
         WHERE user_id = ? AND status = 'aktif' AND id != ?
         LIMIT 1`,
        [data.user_id, id]
      );

      if (duplicate.length) {
        await connection.rollback();
        redirect(`${PATH}/edit/${id}?error=registered`);
      }
    }

    const [kamarRows] = await connection.execute(
      `SELECT id, status FROM kamar
       WHERE id = ? FOR UPDATE`,
      [data.kamar_id]
    );

    if (!kamarRows.length) {
      await connection.rollback();
      redirect(`${PATH}/edit/${id}?error=kamar`);
    }

    if (data.status === "aktif") {
      const [occupied] = await connection.execute(
        `SELECT id FROM penghuni
         WHERE kamar_id = ? AND status = 'aktif' AND id != ?
         LIMIT 1`,
        [data.kamar_id, id]
      );

      if (occupied.length || kamarRows[0].status === "perbaikan") {
        await connection.rollback();
        redirect(`${PATH}/edit/${id}?error=kamar`);
      }
    }

    await connection.execute(
      `UPDATE penghuni SET
        user_id = ?,
        kamar_id = ?,
        no_hp = ?,
        alamat = ?,
        tanggal_masuk = ?,
        tanggal_keluar = ?,
        status = ?
       WHERE id = ?`,
      [
        data.user_id,
        data.kamar_id,
        data.no_hp,
        data.alamat,
        data.tanggal_masuk,
        data.tanggal_keluar,
        data.status,
        id,
      ]
    );

    await sinkronkanKamar(connection, [
      current.kamar_id,
      data.kamar_id,
    ]);

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath(PATH);
  revalidatePath(KAMAR_PATH);

  redirect(`${PATH}?success=updated`);
}

export async function ubahStatusPenghuni(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "");

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !["aktif", "keluar"].includes(status)
  ) {
    redirect(PATH);
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      "SELECT * FROM penghuni WHERE id = ? FOR UPDATE",
      [id]
    );

    if (!rows.length) {
      await connection.rollback();
      redirect(PATH);
    }

    const penghuni = rows[0];

    if (status === "aktif") {
      const [userRows] = await connection.execute(
        `SELECT id FROM users
         WHERE id = ? AND role = 'user' AND status = 'aktif'
         FOR UPDATE`,
        [penghuni.user_id]
      );

      if (!userRows.length) {
        await connection.rollback();
        redirect(`${PATH}?error=user`);
      }

      const [kamarRows] = await connection.execute(
        "SELECT id, status FROM kamar WHERE id = ? FOR UPDATE",
        [penghuni.kamar_id]
      );

      if (!kamarRows.length || kamarRows[0].status === "perbaikan") {
        await connection.rollback();
        redirect(`${PATH}?error=kamar`);
      }

      const [duplicate] = await connection.execute(
        `SELECT id FROM penghuni
         WHERE user_id = ? AND status = 'aktif' AND id != ?
         LIMIT 1`,
        [penghuni.user_id, id]
      );

      const [occupied] = await connection.execute(
        `SELECT id FROM penghuni
         WHERE kamar_id = ? AND status = 'aktif' AND id != ?
         LIMIT 1`,
        [penghuni.kamar_id, id]
      );

      if (duplicate.length || occupied.length) {
        await connection.rollback();
        redirect(`${PATH}?error=conflict`);
      }

      await connection.execute(
        `UPDATE penghuni SET
          status = 'aktif',
          tanggal_keluar = NULL
         WHERE id = ?`,
        [id]
      );
    } else {
      await connection.execute(
        `UPDATE penghuni SET
          status = 'keluar',
          tanggal_keluar = COALESCE(tanggal_keluar, CURDATE())
         WHERE id = ?`,
        [id]
      );
    }

    await sinkronkanKamar(connection, [penghuni.kamar_id]);

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath(PATH);
  revalidatePath(KAMAR_PATH);

  redirect(`${PATH}?success=status`);
}

export async function hapusPenghuni(formData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) redirect(PATH);

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      "SELECT * FROM penghuni WHERE id = ? FOR UPDATE",
      [id]
    );

    if (!rows.length) {
      await connection.rollback();
      redirect(PATH);
    }

    const penghuni = rows[0];

    // Riwayat tagihan dan pembayaran menggunakan penghuni_id.
    // Karena itu penghuni tidak boleh dihapus jika sudah memiliki tagihan.
    const [tagihan] = await connection.execute(
      "SELECT id FROM tagihan WHERE penghuni_id = ? LIMIT 1",
      [id]
    );

    if (tagihan.length) {
      await connection.rollback();
      redirect(`${PATH}?error=has_history`);
    }

    await connection.execute(
      "DELETE FROM penghuni WHERE id = ?",
      [id]
    );

    await sinkronkanKamar(connection, [penghuni.kamar_id]);

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath(PATH);
  revalidatePath(KAMAR_PATH);

  redirect(`${PATH}?success=deleted`);
}
