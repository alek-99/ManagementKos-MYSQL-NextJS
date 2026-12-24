
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";
import { hapusKamar } from "@/app/actions/admin/kamar";

export const metadata = {
  title: "Data Kamar | Management Kos",
};

const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value));

const statusBadge = {
  tersedia: "success",
  terisi: "primary",
  perbaikan: "warning",
};

export default async function KamarPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;
  const keyword = String(params?.q || "").trim();

  const [kamar] = await pool.execute(
    `SELECT
       k.*,
       (SELECT COUNT(*) FROM penghuni p
        WHERE p.kamar_id = k.id AND p.status = 'aktif') AS jumlah_penghuni
     FROM kamar k
     WHERE k.nomor_kamar LIKE ? OR COALESCE(k.nama_kamar, '') LIKE ?
     ORDER BY k.created_at DESC`,
    [`%${keyword}%`, `%${keyword}%`]
  );

  const [stats] = await pool.execute(
    `SELECT
      COUNT(*) AS total,
      SUM(status = 'tersedia') AS tersedia,
      SUM(status = 'terisi') AS terisi,
      SUM(status = 'perbaikan') AS perbaikan
     FROM kamar`
  );

  const data = stats[0];

  const [error, success] = [
    params?.error,
    params?.success,
  ];

  return (
    <div className="container-fluid">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold mb-1">Data Kamar</h3>
          <p className="text-muted mb-0">
            Kelola informasi dan ketersediaan kamar kos.
          </p>
        </div>

        <Link href="/admin/kamar/tambah" className="btn btn-success">
          <i className="bi bi-plus-lg me-2"></i>
          Tambah Kamar
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {error === "occupied"
            ? "Kamar masih memiliki penghuni aktif."
            : error === "has_history"
              ? "Kamar tidak dapat dihapus karena memiliki riwayat penghuni."
              : "Terjadi kesalahan saat memproses data."}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          Data kamar berhasil diproses.
        </div>
      )}

      <div className="row g-3 mb-4">
        {[
          ["Total Kamar", data.total || 0, "primary", "bi-door-closed"],
          ["Tersedia", data.tersedia || 0, "success", "bi-door-open"],
          ["Terisi", data.terisi || 0, "info", "bi-house-check"],
          ["Perbaikan", data.perbaikan || 0, "warning", "bi-tools"],
        ].map(([label, value, color, icon]) => (
          <div className="col-6 col-xl-3" key={label}>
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
            Daftar Kamar
          </h5>
        </div>

        <div className="card-body">
          <form className="row g-2 mb-4">
            <div className="col-md-5">
              <input
                type="search"
                name="q"
                defaultValue={keyword}
                className="form-control"
                placeholder="Cari nomor atau nama kamar..."
              />
            </div>

            <div className="col-auto">
              <button className="btn btn-primary">
                <i className="bi bi-search me-1"></i>
                Cari
              </button>
            </div>

            <div className="col-auto">
              <Link href="/admin/kamar" className="btn btn-light border">
                Reset
              </Link>
            </div>
          </form>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>No</th>
                  <th>Nomor Kamar</th>
                  <th>Nama Kamar</th>
                  <th>Harga Bulanan</th>
                  <th>Fasilitas</th>
                  <th>Penghuni</th>
                  <th>Status</th>
                  <th className="text-end">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {kamar.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-5 text-muted">
                      Belum ada data kamar.
                    </td>
                  </tr>
                ) : (
                  kamar.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">
                        {item.nomor_kamar}
                      </td>
                      <td>{item.nama_kamar || "-"}</td>
                      <td>{rupiah(item.harga_bulanan)}</td>
                      <td>
                        <span
                          className="d-inline-block text-truncate"
                          style={{ maxWidth: 150 }}
                          title={item.fasilitas || ""}
                        >
                          {item.fasilitas || "-"}
                        </span>
                      </td>
                      <td>{item.jumlah_penghuni} orang</td>
                      <td>
                        <span className={`badge text-bg-${statusBadge[item.status]}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex justify-content-end gap-1">
                          <Link
                            href={`/admin/kamar/edit/${item.id}`}
                            className="btn btn-sm btn-warning"
                            title="Edit"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </Link>

                          <form action={hapusKamar}>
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
          Menampilkan {kamar.length} data kamar.
        </div>
      </div>
    </div>
  );
}
