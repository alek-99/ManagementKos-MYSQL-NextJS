import Link from "next/link";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { hapusMetodePembayaran } from "@/app/actions/admin/metode-pembayaran";

export const metadata = {
  title: "Metode Pembayaran | Management Kos",
};

export default async function MetodePembayaranPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;

  const [metode] = await pool.execute(`
    SELECT
      m.*,
      COUNT(p.id) AS total_penggunaan
    FROM metode_pembayaran m
    LEFT JOIN pembayaran p ON p.metode_id = m.id
    GROUP BY m.id
    ORDER BY m.created_at DESC
  `);

  const [stats] = await pool.execute(`
    SELECT
      COUNT(*) AS total,
      SUM(status = 'aktif') AS aktif,
      SUM(status = 'nonaktif') AS nonaktif
    FROM metode_pembayaran
  `);

  const statistik = stats[0];

  return (
    <div className="container-fluid py-3">

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h3 className="fw-bold mb-1">Metode Pembayaran</h3>
          <p className="text-muted mb-0">
            Kelola rekening bank dan QRIS pembayaran kos.
          </p>
        </div>

        <Link
          href="/admin/metode-pembayaran/tambah"
          className="btn btn-success"
        >
          <i className="bi bi-plus-lg me-2"></i>
          Tambah Metode
        </Link>
      </div>

      {params?.success && (
        <div className="alert alert-success alert-dismissible fade show">
          {params.success}
          <button className="btn-close" data-bs-dismiss="alert"></button>
        </div>
      )}

      {params?.error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {params.error}
          <button className="btn-close" data-bs-dismiss="alert"></button>
        </div>
      )}

      <div className="row g-3 mb-4">
        {[
          {
            title: "Total Metode",
            value: statistik.total || 0,
            icon: "bi-wallet2",
            color: "primary",
          },
          {
            title: "Metode Aktif",
            value: statistik.aktif || 0,
            icon: "bi-check-circle",
            color: "success",
          },
          {
            title: "Metode Nonaktif",
            value: statistik.nonaktif || 0,
            icon: "bi-pause-circle",
            color: "secondary",
          },
        ].map((item) => (
          <div className="col-md-4" key={item.title}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex align-items-center gap-3">
                <div
                  className={`rounded-3 bg-${item.color}-subtle text-${item.color} p-3`}
                >
                  <i className={`bi ${item.icon} fs-3`}></i>
                </div>
                <div>
                  <div className="text-muted small">{item.title}</div>
                  <h3 className="fw-bold mb-0">{item.value}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="fw-bold mb-0">Daftar Metode Pembayaran</h5>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-3">Metode</th>
                  <th>Informasi</th>
                  <th>Penggunaan</th>
                  <th>Status</th>
                  <th className="text-end pe-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {metode.map((item) => (
                  <tr key={item.id}>
                    <td className="ps-3">
                      <div className="d-flex align-items-center gap-2">
                        <div className="rounded bg-light p-2">
                          <i
                            className={`bi ${
                              item.nama_metode === "qris"
                                ? "bi-qr-code"
                                : "bi-bank"
                            } fs-4`}
                          ></i>
                        </div>

                        <div>
                          <div className="fw-semibold text-uppercase">
                            {item.nama_metode}
                          </div>
                          <small className="text-muted">
                            ID #{item.id}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {item.nama_metode === "transfer" ? (
                        <>
                          <div className="fw-semibold">{item.nama_bank}</div>
                          <div className="small text-muted">
                            {item.nomor_rekening}
                          </div>
                          <div className="small text-muted">
                            a.n. {item.atas_nama}
                          </div>
                        </>
                      ) : (
                        <div>
                          {item.gambar_qris ? (
                            <a
                              href={item.gambar_qris}
                              target="_blank"
                              rel="noreferrer"
                              className="text-decoration-none"
                            >
                              <i className="bi bi-image me-1"></i>
                              Lihat QRIS
                            </a>
                          ) : (
                            <span className="text-muted">Belum tersedia</span>
                          )}
                        </div>
                      )}
                    </td>

                    <td>
                      <span className="badge text-bg-light">
                        {item.total_penggunaan} transaksi
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          item.status === "aktif"
                            ? "text-bg-success"
                            : "text-bg-secondary"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="text-end pe-3">
                      <div className="d-flex justify-content-end gap-2">
                        <Link
                          href={`/admin/metode-pembayaran/edit/${item.id}`}
                          className="btn btn-sm btn-outline-primary"
                          title="Edit"
                        >
                          <i className="bi bi-pencil"></i>
                        </Link>

                        <form action={hapusMetodePembayaran}>
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />
                          <button
                            type="submit"
                            className="btn btn-sm btn-outline-danger"
                            title="Hapus"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}

                {metode.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-5">
                      <i className="bi bi-wallet2 fs-1 text-muted"></i>
                      <p className="text-muted mt-2 mb-0">
                        Belum ada metode pembayaran.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}