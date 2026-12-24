
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";

import {
  hapusPengguna,
  ubahStatusPengguna,
} from "@/app/actions/admin/pengguna";

export const metadata = {
  title: "Akun Pengguna | Management Kos",
};

const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

export default async function PenggunaPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;
  const keyword = String(params?.q || "").trim();

  const [pengguna] = await pool.execute(
    `SELECT
       u.id,
       u.nama,
       u.email,
       u.status,
       u.created_at,
       p.id AS penghuni_id,
       p.no_hp,
       p.tanggal_masuk,
       p.tanggal_keluar,
       p.status AS status_penghuni,
       k.nomor_kamar,
       k.nama_kamar
     FROM users u
     LEFT JOIN penghuni p
       ON p.user_id = u.id AND p.status = 'aktif'
     LEFT JOIN kamar k
       ON k.id = p.kamar_id
     WHERE u.role = 'user'
       AND (
         u.nama LIKE ?
         OR u.email LIKE ?
         OR COALESCE(p.no_hp, '') LIKE ?
         OR COALESCE(k.nomor_kamar, '') LIKE ?
       )
     ORDER BY u.created_at DESC`,
    [
      `%${keyword}%`,
      `%${keyword}%`,
      `%${keyword}%`,
      `%${keyword}%`,
    ]
  );

  const [stats] = await pool.execute(
    `SELECT
       COUNT(*) AS total,
       SUM(status = 'aktif') AS aktif,
       SUM(status = 'nonaktif') AS nonaktif
     FROM users
     WHERE role = 'user'`
  );

  const data = stats[0];

  const formatTanggal = (tanggal) => {
    if (!tanggal) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(tanggal));
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Akun Pengguna</h3>
          <p className="text-muted mb-0">
            Kelola akun penyewa dan akses pengguna aplikasi kost.
          </p>
        </div>

        <Link
          href="/admin/pengguna/tambah"
          className="btn btn-success"
        >
          <i className="bi bi-person-plus me-2"></i>
          Tambah Pengguna
        </Link>
      </div>

      {/* ALERT */}
      {params?.error && (
        <div className="alert alert-danger alert-dismissible fade show">
          <i className="bi bi-exclamation-circle me-2"></i>

          {params.error === "has_history"
            ? "Akun tidak dapat dihapus karena memiliki riwayat penghuni."
            : params.error === "has_payment"
              ? "Akun tidak dapat dihapus karena memiliki riwayat pembayaran."
              : "Terjadi kesalahan saat memproses akun."}

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
          />
        </div>
      )}

      {params?.success && (
        <div className="alert alert-success alert-dismissible fade show">
          <i className="bi bi-check-circle me-2"></i>
          {params.success === "created"
            ? "Akun pengguna berhasil ditambahkan."
            : params.success === "updated"
              ? "Akun pengguna berhasil diperbarui."
              : params.success === "deleted"
                ? "Akun pengguna berhasil dihapus."
                : "Status akun berhasil diperbarui."}

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
          />
        </div>
      )}

      {/* STATISTIK */}
      <div className="row g-3 mb-4">
        {[
          {
            label: "Total Pengguna",
            value: data.total,
            color: "primary",
            icon: "bi-people",
          },
          {
            label: "Akun Aktif",
            value: data.aktif,
            color: "success",
            icon: "bi-person-check",
          },
          {
            label: "Akun Nonaktif",
            value: data.nonaktif,
            color: "secondary",
            icon: "bi-person-x",
          },
        ].map((item) => (
          <div className="col-6 col-xl-4" key={item.label}>
            <div className={`small-box text-bg-${item.color}`}>
              <div className="inner">
                <h3>{Number(item.value || 0)}</h3>
                <p>{item.label}</p>
              </div>
              <div className="small-box-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TABEL */}
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title fw-semibold mb-0">
            Daftar Akun Pengguna
          </h5>

          <span className="badge text-bg-primary">
            {pengguna.length} pengguna
          </span>
        </div>

        <div className="card-body">

          {/* SEARCH */}
          <form className="row g-2 mb-4">
            <div className="col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="search"
                  name="q"
                  className="form-control"
                  placeholder="Cari nama, email, HP, nomor kamar..."
                  defaultValue={keyword}
                />
              </div>
            </div>

            <div className="col-auto">
              <button className="btn btn-primary">
                Cari
              </button>
            </div>

            <div className="col-auto">
              <Link
                href="/admin/pengguna"
                className="btn btn-light border"
              >
                Reset
              </Link>
            </div>
          </form>

          {/* TABLE */}
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 55 }}>No</th>
                  <th>Pengguna</th>
                  <th>Kontak</th>
                  <th>Kamar</th>
                  <th>Tanggal Daftar</th>
                  <th>Status Akun</th>
                  <th>Status Hunian</th>
                  <th className="text-end">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {pengguna.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="text-center py-5 text-muted"
                    >
                      <i className="bi bi-person-x fs-2 d-block mb-2"></i>
                      Tidak ada akun pengguna ditemukan.
                    </td>
                  </tr>
                ) : (
                  pengguna.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>

                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center fw-bold"
                            style={{
                              width: 40,
                              height: 40,
                              flexShrink: 0,
                            }}
                          >
                            {item.nama.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <div className="fw-semibold">
                              {item.nama}
                            </div>
                            <small className="text-muted">
                              ID #{item.id}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div>{item.email}</div>
                        <small className="text-muted">
                          {item.no_hp || "Nomor HP belum tersedia"}
                        </small>
                      </td>

                      <td>
                        {item.nomor_kamar ? (
                          <>
                            <span className="fw-semibold">
                              {item.nomor_kamar}
                            </span>
                            <div className="small text-muted">
                              {item.nama_kamar || "Kamar"}
                            </div>
                          </>
                        ) : (
                          <span className="text-muted">
                            Belum menempati kamar
                          </span>
                        )}
                      </td>

                      <td>{formatTanggal(item.created_at)}</td>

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

                      <td>
                        {item.penghuni_id ? (
                          <span className="badge text-bg-success">
                            Menghuni
                          </span>
                        ) : (
                          <span className="badge text-bg-light border text-secondary">
                            Belum menghuni
                          </span>
                        )}
                      </td>

                      <td>
                        <div className="d-flex justify-content-end gap-1">

                          <Link
                            href={`/admin/pengguna/detail/${item.id}`}
                            className="btn btn-sm btn-info text-white"
                            title="Detail"
                          >
                            <i className="bi bi-eye"></i>
                          </Link>

                          <Link
                            href={`/admin/pengguna/edit/${item.id}`}
                            className="btn btn-sm btn-warning"
                            title="Edit"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </Link>

                          <form action={ubahStatusPengguna}>
                            <input
                              type="hidden"
                              name="id"
                              value={item.id}
                            />

                            <input
                              type="hidden"
                              name="status"
                              value={
                                item.status === "aktif"
                                  ? "nonaktif"
                                  : "aktif"
                              }
                            />

                            <button
                              className={`btn btn-sm ${
                                item.status === "aktif"
                                  ? "btn-secondary"
                                  : "btn-success"
                              }`}
                              title={
                                item.status === "aktif"
                                  ? "Nonaktifkan"
                                  : "Aktifkan"
                              }
                            >
                              <i
                                className={`bi ${
                                  item.status === "aktif"
                                    ? "bi-person-x"
                                    : "bi-person-check"
                                }`}
                              ></i>
                            </button>
                          </form>

                          <form action={hapusPengguna}>
                            <input
                              type="hidden"
                              name="id"
                              value={item.id}
                            />

                            <button
                              className="btn btn-sm btn-danger"
                              title="Hapus"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </form>

                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-footer text-muted small">
          Menampilkan {pengguna.length} akun pengguna.
        </div>
      </div>
    </div>
  );
}
