
import Link from "next/link";
import { notFound } from "next/navigation";

import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";

export const metadata = {
  title: "Detail Pengguna | Management Kos",
};

const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const tanggal = (value) => {
  if (!value) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
};

export default async function DetailPenggunaPage({ params }) {
  await requireRole("admin");

  const { id } = await params;

  const [users] = await pool.execute(
    `SELECT id, nama, email, role, status, created_at
     FROM users
     WHERE id = ? AND role = 'user'
     LIMIT 1`,
    [id]
  );

  if (!users.length) notFound();

  const user = users[0];

  const [penghuni] = await pool.execute(
    `SELECT
       p.id,
       p.no_hp,
       p.alamat,
       p.tanggal_masuk,
       p.tanggal_keluar,
       p.status,
       k.nomor_kamar,
       k.nama_kamar,
       k.harga_bulanan
     FROM penghuni p
     INNER JOIN kamar k ON k.id = p.kamar_id
     WHERE p.user_id = ?
     ORDER BY p.created_at DESC`,
    [id]
  );

  const [pembayaran] = await pool.execute(
    `SELECT
       COUNT(*) AS total,
       COALESCE(SUM(
         CASE WHEN status = 'disetujui'
         THEN jumlah_bayar ELSE 0 END
       ), 0) AS total_disetujui
     FROM pembayaran
     WHERE user_id = ?`,
    [id]
  );

  const aktif = penghuni.find(
    (item) => item.status === "aktif"
  );

  return (
    <div className="container-fluid">

      <div className="mb-4">
        <Link
          href="/admin/pengguna"
          className="text-decoration-none"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Akun Pengguna
        </Link>

        <h3 className="fw-bold mt-3 mb-1">
          Detail Pengguna
        </h3>

        <p className="text-muted mb-0">
          Informasi lengkap akun dan riwayat hunian.
        </p>
      </div>

      <div className="row g-3">

        {/* PROFIL */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-body text-center">

              <div
                className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center fw-bold mx-auto mb-3"
                style={{
                  width: 90,
                  height: 90,
                  fontSize: 34,
                }}
              >
                {user.nama.charAt(0).toUpperCase()}
              </div>

              <h4 className="fw-bold mb-1">
                {user.nama}
              </h4>

              <p className="text-muted">
                {user.email}
              </p>

              <span
                className={`badge text-bg-${
                  user.status === "aktif"
                    ? "success"
                    : "secondary"
                }`}
              >
                Akun {user.status}
              </span>

              <hr />

              <div className="text-start">
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">ID Pengguna</span>
                  <strong>#{user.id}</strong>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Role</span>
                  <strong>Penghuni</strong>
                </div>

                <div className="d-flex justify-content-between">
                  <span className="text-muted">Terdaftar</span>
                  <strong>{tanggal(user.created_at)}</strong>
                </div>
              </div>

              <hr />

              <Link
                href={`/admin/pengguna/edit/${user.id}`}
                className="btn btn-warning w-100"
              >
                <i className="bi bi-pencil-square me-2"></i>
                Edit Akun
              </Link>

            </div>
          </div>
        </div>

        {/* RINGKASAN */}
        <div className="col-lg-8">

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <div className="small-box text-bg-primary">
                <div className="inner">
                  <h3>{penghuni.length}</h3>
                  <p>Total Riwayat Hunian</p>
                </div>
                <div className="small-box-icon">
                  <i className="bi bi-house-door"></i>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="small-box text-bg-success">
                <div className="inner">
                  <h3>{rupiah(pembayaran[0].total_disetujui)}</h3>
                  <p>Total Pembayaran Disetujui</p>
                </div>
                <div className="small-box-icon">
                  <i className="bi bi-wallet2"></i>
                </div>
              </div>
            </div>
          </div>

          {/* HUNIAN AKTIF */}
          <div className="card">
            <div className="card-header">
              <h5 className="card-title fw-semibold mb-0">
                <i className="bi bi-house-check me-2"></i>
                Informasi Hunian Saat Ini
              </h5>
            </div>

            <div className="card-body">
              {aktif ? (
                <div className="row g-3">
                  <div className="col-md-6">
                    <small className="text-muted">Nomor Kamar</small>
                    <h5 className="fw-bold mt-1">
                      {aktif.nomor_kamar}
                    </h5>
                  </div>

                  <div className="col-md-6">
                    <small className="text-muted">Nama Kamar</small>
                    <h5 className="fw-bold mt-1">
                      {aktif.nama_kamar || "-"}
                    </h5>
                  </div>

                  <div className="col-md-6">
                    <small className="text-muted">Harga Bulanan</small>
                    <h5 className="fw-bold mt-1">
                      {rupiah(aktif.harga_bulanan)}
                    </h5>
                  </div>

                  <div className="col-md-6">
                    <small className="text-muted">Tanggal Masuk</small>
                    <h5 className="fw-bold mt-1">
                      {tanggal(aktif.tanggal_masuk)}
                    </h5>
                  </div>

                  <div className="col-12">
                    <small className="text-muted">Nomor HP</small>
                    <div className="fw-semibold">
                      {aktif.no_hp || "-"}
                    </div>
                  </div>

                  <div className="col-12">
                    <small className="text-muted">Alamat</small>
                    <div>{aktif.alamat || "-"}</div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4 text-muted">
                  <i className="bi bi-house-x fs-1 d-block mb-2"></i>
                  Pengguna belum memiliki hunian aktif.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* RIWAYAT HUNIAN */}
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title fw-semibold mb-0">
                Riwayat Hunian
              </h5>
            </div>

            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>No</th>
                      <th>Kamar</th>
                      <th>Harga Bulanan</th>
                      <th>Tanggal Masuk</th>
                      <th>Tanggal Keluar</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {penghuni.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center py-4 text-muted"
                        >
                          Belum ada riwayat hunian.
                        </td>
                      </tr>
                    ) : (
                      penghuni.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>

                          <td>
                            <strong>{item.nomor_kamar}</strong>
                            <div className="small text-muted">
                              {item.nama_kamar || "-"}
                            </div>
                          </td>

                          <td>{rupiah(item.harga_bulanan)}</td>
                          <td>{tanggal(item.tanggal_masuk)}</td>
                          <td>{tanggal(item.tanggal_keluar)}</td>

                          <td>
                            <span
                              className={`badge text-bg-${
                                item.status === "aktif"
                                  ? "success"
                                  : "secondary"
                              }`}
                            >
                              {item.status}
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

        {/* RIWAYAT PEMBAYARAN */}
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="fw-semibold mb-1">
                    Ringkasan Pembayaran
                  </h5>
                  <p className="text-muted small mb-0">
                    Jumlah seluruh transaksi pembayaran pengguna.
                  </p>
                </div>

                <h4 className="fw-bold mb-0">
                  {Number(pembayaran[0].total || 0)}
                </h4>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
