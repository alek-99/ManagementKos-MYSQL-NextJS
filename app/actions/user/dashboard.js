
"use server";

import "server-only";

import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function getUserDashboardData() {
  const session = await requireRole("user");

  const userId = session.id;

  // Informasi penghuni dan kamar
  const [penghuniRows] = await pool.execute(
    `
    SELECT
      p.id,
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
    LEFT JOIN kamar k ON k.id = p.kamar_id
    WHERE p.user_id = ?
      AND p.status = 'aktif'
    ORDER BY p.id DESC
    LIMIT 1
    `,
    [userId]
  );

  const penghuni = penghuniRows[0] || null;

  // Default statistik
  const emptyStats = {
    total_tagihan: 0,
    total_lunas: 0,
    total_belum_bayar: 0,
    total_terlambat: 0,
    total_pembayaran: 0,
    total_menunggu: 0,
    total_nominal_lunas: 0,
  };

  if (!penghuni) {
    return {
      session,
      penghuni: null,
      stats: emptyStats,
      tagihanTerbaru: [],
      pembayaranTerbaru: [],
      notifikasiTerbaru: [],
      jumlahNotifikasi: 0,
    };
  }

  const penghuniId = penghuni.id;

  // Ambil statistik dashboard
  const [statsRows] = await pool.execute(
    `
    SELECT
      COUNT(*) AS total_tagihan,

      SUM(
        CASE WHEN status = 'lunas'
        THEN 1 ELSE 0 END
      ) AS total_lunas,

      SUM(
        CASE WHEN status IN ('belum_bayar', 'menunggu_verifikasi')
        THEN 1 ELSE 0 END
      ) AS total_belum_bayar,

      SUM(
        CASE
          WHEN status = 'terlambat'
            OR (
              status IN ('belum_bayar', 'menunggu_verifikasi')
              AND jatuh_tempo < CURDATE()
            )
          THEN 1 ELSE 0
        END
      ) AS total_terlambat

    FROM tagihan
    WHERE penghuni_id = ?
    `,
    [penghuniId]
  );

  // Statistik pembayaran
  const [paymentStatsRows] = await pool.execute(
    `
    SELECT
      COUNT(*) AS total_pembayaran,

      SUM(
        CASE WHEN status = 'menunggu'
        THEN 1 ELSE 0 END
      ) AS total_menunggu,

      SUM(
        CASE WHEN status = 'disetujui'
        THEN jumlah_bayar ELSE 0 END
      ) AS total_nominal_lunas

    FROM pembayaran
    WHERE user_id = ?
    `,
    [userId]
  );

  const stats = {
    ...emptyStats,
    ...statsRows[0],
    ...paymentStatsRows[0],
  };

  // Tagihan terbaru
  const [tagihanTerbaru] = await pool.execute(
    `
    SELECT
      id,
      kode_tagihan,
      bulan,
      tahun,
      tanggal_tagihan,
      jatuh_tempo,
      jumlah_tagihan,
      status,
      keterangan
    FROM tagihan
    WHERE penghuni_id = ?
    ORDER BY tahun DESC, bulan DESC
    LIMIT 5
    `,
    [penghuniId]
  );

  // Pembayaran terbaru
  const [pembayaranTerbaru] = await pool.execute(
    `
    SELECT
      p.id,
      p.jumlah_bayar,
      p.tanggal_bayar,
      p.status,
      mp.nama_metode,
      t.kode_tagihan
    FROM pembayaran p
    LEFT JOIN metode_pembayaran mp
      ON mp.id = p.metode_id
    LEFT JOIN tagihan t
      ON t.id = p.tagihan_id
    WHERE p.user_id = ?
    ORDER BY p.tanggal_bayar DESC
    LIMIT 5
    `,
    [userId]
  );

  // Notifikasi terbaru
  const [notifikasiTerbaru] = await pool.execute(
    `
    SELECT
      id,
      tipe,
      judul,
      pesan,
      status,
      created_at
    FROM notifikasi
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 5
    `,
    [userId]
  );

  // Jumlah notifikasi belum dibaca
  const [notificationCount] = await pool.execute(
    `
    SELECT COUNT(*) AS total
    FROM notifikasi
    WHERE user_id = ?
      AND status = 'belum_dibaca'
    `,
    [userId]
  );

  return {
    session,
    penghuni,
    stats,
    tagihanTerbaru,
    pembayaranTerbaru,
    notifikasiTerbaru,
    jumlahNotifikasi: Number(notificationCount[0].total || 0),
  };
}
