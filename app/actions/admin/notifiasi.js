
"use server";

import "server-only";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";

function validId(value) {
  return /^\d+$/.test(String(value)) && Number(value) > 0;
}

// ==========================================
// AMBIL SEMUA NOTIFIKASI ADMIN
// ==========================================

export async function getAdminNotifications() {
  const session = await requireRole("admin");

  const [rows] = await pool.execute(
    `
    SELECT
      n.id,
      n.pengirim_id,
      n.tipe,
      n.judul,
      n.pesan,
      n.referensi_tipe,
      n.referensi_id,
      n.status,
      n.dibaca_pada,
      n.created_at,
      u.nama AS nama_pengirim
    FROM notifikasi n
    LEFT JOIN users u ON u.id = n.pengirim_id
    WHERE n.user_id = ?
    ORDER BY n.created_at DESC, n.id DESC
    LIMIT 100
    `,
    [session.id]
  );

  return rows;
}

// ==========================================
// JUMLAH NOTIFIKASI BELUM DIBACA
// ==========================================

export async function getAdminUnreadNotificationCount() {
  const session = await requireRole("admin");

  const [rows] = await pool.execute(
    `
    SELECT COUNT(*) AS total
    FROM notifikasi
    WHERE user_id = ?
      AND status = 'belum_dibaca'
    `,
    [session.id]
  );

  return Number(rows[0]?.total || 0);
}

// ==========================================
// TANDAI SATU NOTIFIKASI SUDAH DIBACA
// ==========================================

export async function markAdminNotificationRead(id) {
  const session = await requireRole("admin");

  if (!validId(id)) {
    return {
      success: false,
      message: "ID notifikasi tidak valid.",
    };
  }

  await pool.execute(
    `
    UPDATE notifikasi
    SET
      status = 'dibaca',
      dibaca_pada = NOW()
    WHERE id = ?
      AND user_id = ?
    `,
    [id, session.id]
  );

  revalidatePath("/admin/notifikasi");
  revalidatePath("/admin/dashboard");

  return {
    success: true,
    message: "Notifikasi berhasil ditandai sudah dibaca.",
  };
}

// ==========================================
// TANDAI SEMUA NOTIFIKASI SUDAH DIBACA
// ==========================================

export async function markAllAdminNotificationsRead() {
  const session = await requireRole("admin");

  await pool.execute(
    `
    UPDATE notifikasi
    SET
      status = 'dibaca',
      dibaca_pada = NOW()
    WHERE user_id = ?
      AND status = 'belum_dibaca'
    `,
    [session.id]
  );

  revalidatePath("/admin/notifikasi");
  revalidatePath("/admin/dashboard");

  return {
    success: true,
    message: "Semua notifikasi berhasil ditandai sudah dibaca.",
  };
}
