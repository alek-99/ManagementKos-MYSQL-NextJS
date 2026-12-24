
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";
import {
  hapusPenghuni,
  ubahStatusPenghuni,
} from "@/app/actions/admin/penghuni";

export const metadata = {
  title: "Data Penghuni | Management Kos",
};

const formatTanggal = (tanggal) => {
  if (!tanggal) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(tanggal));
};

export default async function PenghuniPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;
  const keyword = String(params?.q || "").trim();

  const [penghuni] = await pool.execute(
    `SELECT
       p.*,
       u.nama,
       u.email,
       k.nomor_kamar,
       k.nama_kamar,
       k.harga_bulanan
     FROM penghuni p
     INNER JOIN users u ON u.id = p.user_id
     INNER JOIN kamar k ON k.id = p.kamar_id
     WHERE u.nama LIKE ?
        OR u.email LIKE ?
        OR k.nomor_kamar LIKE ?
        OR COALESCE(p.no_hp, '') LIKE ?
     ORDER BY p.created_at DESC`,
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
       SUM(status = 'keluar') AS keluar
     FROM penghuni`
  );

  const data = stats[0];

  const badge = {
    aktif: "success",
    keluar: "secondary",
  };

  return (
    <div className="container-fluid">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Data Penghuni</h3>
          <p className="text-muted mb-0">
            Kelola data penghuni dan riwayat hunian kos.
          </p>
        </div>

        <Link href="/admin/penghuni/tambah" className="btn btn-success">
          <i className="bi bi-person-plus me-2"></i>
          Tambah Penghuni
        </Link>
      </div>

      {params?.error && (
        <div className="alert alert-danger">
          {params.error === "has_history"
            ? "Penghuni tidak dapat dihapus karena memiliki riwayat tagihan."
            : params.error === "conflict"
              ? "Penghuni atau kamar sudah memiliki penempatan aktif."
              : "Tidak dapat memproses data. Periksa status akun dan kamar."}
        </div>
      )}

      {params?.success && (
        <div className="alert alert-success">
          Data penghuni berhasil diproses.
        </div>
      )}

      <div className="row g-3 mb-4">
        {[
          ["Total Penghuni", data.total || 0, "primary", "bi-people"],
          ["Penghuni Aktif", data.aktif || 0, "success", "bi-person-check"],
          ["Sudah Keluar", data.keluar || 0, "secondary", "bi-person-dash"],
        ].map(([label, value, color, icon]) => (
          <div className="col-md-4" key={label}>
            <div className={`small-box text-bg-${color}`}>
              <div className="inner">
                <h3>{Number(value)}</h3>
                <p>{label}</p>
              </div>
              <div className="small-box-icon">
                <i className={`bi ${icon}`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="card-title fw-semibold mb-0">
            Daftar Penghuni
          </h5>
        </div>

        <div className="card-body">
          <form className="row g-2 mb-4">
            <div className="col-md-5">
              <input
                name="q"
                type="search"
                className="form-control"
                defaultValue={keyword}
                placeholder="Cari nama, email, HP atau kamar..."
              />
            </div>

            <div className="col-auto">
              <button className="btn btn-primary">
                <i className="bi bi-search me-1"></i>
                Cari
              </button>
            </div>

            <div className="col-auto">
              <Link href="/admin/penghuni" className="btn btn-light border">
                Reset
              </Link>
            </div>
          </form>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>No</th>
                  <th>Nama Penghuni</th>
                  <th>Kontak</th>
                  <th>Kamar</th>
                  <th>Harga/Bulan</th>
                  <th>Tanggal Masuk</th>
                  <th>Tanggal Keluar</th>
                  <th>Status</th>
                  <th className="text-end">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {penghuni.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-5 text-muted">
                      Belum ada data penghuni.
                    </td>
                  </tr>
                ) : (
                  penghuni.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>

                      <td>
                        <div className="fw-semibold">{item.nama}</div>
                        <small className="text-muted">{item.email}</small>
                      </td>

                      <td>{item.no_hp || "-"}</td>

                      <td>
                        <span className="fw-semibold">
                          {item.nomor_kamar}
                        </span>
                        <div className="small text-muted">
                          {item.nama_kamar || "-"}
                        </div>
                      </td>

                      <td>
                        {new Intl.NumberFormat("id-ID", {
                          style: "currency",
                          currency: "IDR",
                          maximumFractionDigits: 0,
                        }).format(Number(item.harga_bulanan))}
                      </td>

                      <td>{formatTanggal(item.tanggal_masuk)}</td>
                      <td>{formatTanggal(item.tanggal_keluar)}</td>

                      <td>
                        <span className={`badge text-bg-${badge[item.status]}`}>
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <div className="d-flex justify-content-end gap-1">
                          <Link
                            href={`/admin/penghuni/edit/${item.id}`}
                            className="btn btn-sm btn-warning"
                            title="Edit"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </Link>

                          <form action={ubahStatusPenghuni}>
                            <input type="hidden" name="id" value={item.id} />
                            <input
                              type="hidden"
                              name="status"
                              value={item.status === "aktif" ? "keluar" : "aktif"}
                            />
                            <button
                              className={`btn btn-sm ${item.status === "aktif" ? "btn-secondary" : "btn-success"}`}
                              title={item.status === "aktif" ? "Tandai Keluar" : "Aktifkan Kembali"}
                            >
                              <i className={`bi ${item.status === "aktif" ? "bi-box-arrow-right" : "bi-person-check"}`}></i>
                            </button>
                          </form>

                          <form action={hapusPenghuni}>
                            <input type="hidden" name="id" value={item.id} />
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
          Menampilkan {penghuni.length} data penghuni.
        </div>
      </div>
    </div>
  );
}
