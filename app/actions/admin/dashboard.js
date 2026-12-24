
"use server";

import "server-only";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function getDashboardStats() {
  try {
    // Validasi autentikasi admin
    await requireRole("admin");

    const [
      [penghuniRows],
      [kamarRows],
      [tagihanRows],
      [pembayaranRows],
      [menungguRows],
      [aktivitasRows],
      [pendapatanBulananRows],
    ] = await Promise.all([
      // Statistik penghuni
      pool.query(`
        SELECT
          COUNT(*) AS total,
          COALESCE(SUM(status = 'aktif'), 0) AS aktif,
          COALESCE(SUM(status = 'keluar'), 0) AS keluar
        FROM penghuni
      `),

      // Statistik kamar
      pool.query(`
        SELECT
          COUNT(*) AS total,
          COALESCE(SUM(status = 'tersedia'), 0) AS tersedia,
          COALESCE(SUM(status = 'terisi'), 0) AS terisi,
          COALESCE(SUM(status = 'perbaikan'), 0) AS perbaikan
        FROM kamar
      `),

      // Statistik tagihan
      pool.query(`
        SELECT
          COUNT(*) AS total,
          COALESCE(SUM(status = 'belum_bayar'), 0) AS belum_bayar,
          COALESCE(SUM(status = 'menunggu_verifikasi'), 0) AS menunggu_verifikasi,
          COALESCE(SUM(status = 'lunas'), 0) AS lunas,
          COALESCE(SUM(status = 'terlambat'), 0) AS terlambat,

          COALESCE(
            SUM(
              CASE
                WHEN status IN ('belum_bayar', 'terlambat')
                THEN jumlah_tagihan
                ELSE 0
              END
            ), 0
          ) AS total_tunggakan

        FROM tagihan
      `),

      // Pendapatan bulan berjalan
      pool.query(`
        SELECT
          COUNT(*) AS total,
          COALESCE(SUM(jumlah_bayar), 0) AS total_pendapatan
        FROM pembayaran
        WHERE status = 'disetujui'
          AND tanggal_verifikasi >= DATE_FORMAT(CURDATE(), '%Y-%m-01')
          AND tanggal_verifikasi < DATE_ADD(
            DATE_FORMAT(CURDATE(), '%Y-%m-01'),
            INTERVAL 1 MONTH
          )
      `),

      // Pembayaran menunggu verifikasi
      pool.query(`
        SELECT COUNT(*) AS total
        FROM pembayaran
        WHERE status = 'menunggu'
      `),

      // Aktivitas pembayaran terbaru
      pool.query(`
        SELECT
          p.id,
          u.nama,
          p.jumlah_bayar,
          p.tanggal_bayar,
          p.status,
          t.kode_tagihan,
          mp.nama_metode
        FROM pembayaran p
        INNER JOIN users u
          ON u.id = p.user_id
        INNER JOIN tagihan t
          ON t.id = p.tagihan_id
        INNER JOIN metode_pembayaran mp
          ON mp.id = p.metode_id
        ORDER BY p.created_at DESC
        LIMIT 5
      `),

      // Pendapatan 6 bulan terakhir
      pool.query(`
        SELECT
          DATE_FORMAT(tanggal_verifikasi, '%Y-%m') AS periode,
          MONTH(tanggal_verifikasi) AS bulan,
          YEAR(tanggal_verifikasi) AS tahun,
          COALESCE(SUM(jumlah_bayar), 0) AS total
        FROM pembayaran
        WHERE status = 'disetujui'
          AND tanggal_verifikasi >= DATE_SUB(
            DATE_FORMAT(CURDATE(), '%Y-%m-01'),
            INTERVAL 5 MONTH
          )
          AND tanggal_verifikasi < DATE_ADD(
            DATE_FORMAT(CURDATE(), '%Y-%m-01'),
            INTERVAL 1 MONTH
          )
        GROUP BY
          YEAR(tanggal_verifikasi),
          MONTH(tanggal_verifikasi),
          DATE_FORMAT(tanggal_verifikasi, '%Y-%m')
        ORDER BY tahun ASC, bulan ASC
      `),
    ]);

    // Mengambil data statistik
    const penghuni = penghuniRows[0];
    const kamar = kamarRows[0];
    const tagihan = tagihanRows[0];
    const pembayaran = pembayaranRows[0];

    // Mengubah data numerik agar konsisten
    const toNumber = (value) => Number(value || 0);

    return {
      success: true,

      penghuni: {
        total: toNumber(penghuni.total),
        aktif: toNumber(penghuni.aktif),
        keluar: toNumber(penghuni.keluar),
      },

      kamar: {
        total: toNumber(kamar.total),
        tersedia: toNumber(kamar.tersedia),
        terisi: toNumber(kamar.terisi),
        perbaikan: toNumber(kamar.perbaikan),
      },

      tagihan: {
        total: toNumber(tagihan.total),
        belum_bayar: toNumber(tagihan.belum_bayar),
        menunggu_verifikasi: toNumber(tagihan.menunggu_verifikasi),
        lunas: toNumber(tagihan.lunas),
        terlambat: toNumber(tagihan.terlambat),
        total_tunggakan: toNumber(tagihan.total_tunggakan),
      },

      pembayaran: {
        total: toNumber(pembayaran.total),
        total_pendapatan: toNumber(
          pembayaran.total_pendapatan
        ),
      },

      menunggu: toNumber(menungguRows[0].total),

      aktivitas: aktivitasRows.map((item) => ({
        ...item,
        id: toNumber(item.id),
        jumlah_bayar: toNumber(item.jumlah_bayar),
      })),

      pendapatanBulanan: pendapatanBulananRows.map((item) => ({
        periode: item.periode,
        bulan: toNumber(item.bulan),
        tahun: toNumber(item.tahun),
        total: toNumber(item.total),
      })),
    };
  } catch (error) {
    // Biarkan redirect Next.js tetap berjalan
    if (
      error?.digest?.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("GET DASHBOARD STATS ERROR:", error);

    return {
      success: false,
      error: "Gagal mengambil statistik dashboard.",
    };
  }
}
