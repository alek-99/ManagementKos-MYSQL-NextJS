import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";

import {
  BedDouble,
  CalendarDays,
  Receipt,
  Wallet,
} from "lucide-react";

export default async function UserDashboard() {
  const user = await requireRole("user");

  const [penghuniList] = await pool.execute(
    `SELECT
       p.id,
       p.no_hp,
       p.alamat,
       p.tanggal_masuk,
       p.status,
       k.nomor_kamar,
       k.nama_kamar,
       k.harga_bulanan,
       k.fasilitas
     FROM penghuni p
     JOIN kamar k ON k.id = p.kamar_id
     WHERE p.user_id = ?
       AND p.status = 'aktif'
     ORDER BY p.id DESC
     LIMIT 1`,
    [user.id]
  );

  const penghuni = penghuniList[0];

  let tagihan = {
    total: 0,
    belum_bayar: 0,
    lunas: 0,
  };

  let tagihanTerbaru = [];

  if (penghuni) {
    const [[summary]] = await pool.execute(
      `SELECT
         COUNT(*) AS total,
         SUM(status IN ('belum_bayar', 'terlambat')) AS belum_bayar,
         SUM(status = 'lunas') AS lunas
       FROM tagihan
       WHERE penghuni_id = ?`,
      [penghuni.id]
    );

    tagihan = summary;

    const [rows] = await pool.execute(
      `SELECT
         kode_tagihan,
         bulan,
         tahun,
         jumlah_tagihan,
         jatuh_tempo,
         status
       FROM tagihan
       WHERE penghuni_id = ?
       ORDER BY tahun DESC, bulan DESC
       LIMIT 5`,
      [penghuni.id]
    );

    tagihanTerbaru = rows;
  }

  const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(value || 0));

  const formatTanggal = (value) =>
    new Date(value).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">
          Selamat Datang, {user.nama}
        </h4>

        <p className="text-secondary mb-0">
          Berikut informasi kamar dan pembayaran Anda.
        </p>
      </div>

      {!penghuni ? (
        <div className="alert alert-warning">
          Akun Anda belum memiliki data penghuni aktif.
          Silakan hubungi administrator kos.
        </div>
      ) : (
        <>
          <div className="row g-3">
            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-secondary small">
                    Nomor Kamar
                  </div>

                  <h4 className="fw-bold mt-2">
                    {penghuni.nomor_kamar}
                  </h4>

                  <BedDouble className="text-primary" />
                </div>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-secondary small">
                    Harga Bulanan
                  </div>

                  <h5 className="fw-bold mt-2">
                    {formatRupiah(penghuni.harga_bulanan)}
                  </h5>

                  <Wallet className="text-success" />
                </div>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-secondary small">
                    Tagihan Belum Dibayar
                  </div>

                  <h4 className="fw-bold mt-2">
                    {tagihan.belum_bayar || 0}
                  </h4>

                  <Receipt className="text-warning" />
                </div>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-secondary small">
                    Total Tagihan Lunas
                  </div>

                  <h4 className="fw-bold mt-2">
                    {tagihan.lunas || 0}
                  </h4>

                  <CalendarDays className="text-info" />
                </div>
              </div>
            </div>
          </div>

          <div className="row g-3 mt-2">
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">
                    Informasi Kamar Saya
                  </h6>

                  <h4 className="text-success fw-bold">
                    {penghuni.nomor_kamar}
                  </h4>

                  <p className="mb-2">
                    {penghuni.nama_kamar || "Kamar Kos"}
                  </p>

                  <hr />

                  <div className="mb-2">
                    <small className="text-secondary">
                      Tanggal Masuk
                    </small>

                    <div className="fw-semibold">
                      {formatTanggal(penghuni.tanggal_masuk)}
                    </div>
                  </div>

                  <div className="mb-2">
                    <small className="text-secondary">
                      Harga Sewa
                    </small>

                    <div className="fw-semibold">
                      {formatRupiah(penghuni.harga_bulanan)}
                    </div>
                  </div>

                  <div>
                    <small className="text-secondary">
                      Fasilitas
                    </small>

                    <div>{penghuni.fasilitas || "-"}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">
                    Tagihan Terbaru
                  </h6>

                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead>
                        <tr>
                          <th>Kode</th>
                          <th>Jumlah</th>
                          <th>Jatuh Tempo</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {tagihanTerbaru.length === 0 ? (
                          <tr>
                            <td
                              colSpan="4"
                              className="text-center text-secondary py-4"
                            >
                              Belum ada tagihan.
                            </td>
                          </tr>
                        ) : (
                          tagihanTerbaru.map((item) => (
                            <tr key={item.kode_tagihan}>
                              <td>{item.kode_tagihan}</td>

                              <td>
                                {formatRupiah(item.jumlah_tagihan)}
                              </td>

                              <td>
                                {formatTanggal(item.jatuh_tempo)}
                              </td>

                              <td>
                                <span
                                  className={`badge ${
                                    item.status === "lunas"
                                      ? "bg-success"
                                      : item.status === "terlambat"
                                      ? "bg-danger"
                                      : "bg-warning text-dark"
                                  }`}
                                >
                                  {item.status.replaceAll("_", " ")}
                                </span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}