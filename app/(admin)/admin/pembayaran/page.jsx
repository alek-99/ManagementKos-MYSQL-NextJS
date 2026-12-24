import Link from "next/link";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";

export const metadata = {
  title: "Management Pembayaran | Management Kos",
};

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function tanggal(value) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

function badgeStatus(status) {
  const variants = {
    menunggu: "warning",
    disetujui: "success",
    ditolak: "danger",
  };

  const labels = {
    menunggu: "Menunggu Verifikasi",
    disetujui: "Disetujui",
    ditolak: "Ditolak",
  };

  return (
    <span className={`badge text-bg-${variants[status] || "secondary"}`}>
      {labels[status] || status}
    </span>
  );
}

export default async function PembayaranPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;
  const filter = ["menunggu", "disetujui", "ditolak"].includes(params?.status)
    ? params.status
    : "";

  const keyword = String(params?.keyword || "").trim().slice(0, 100);

  const conditions = [];
  const values = [];

  if (filter) {
    conditions.push("p.status = ?");
    values.push(filter);
  }

  if (keyword) {
    conditions.push(`(
      u.nama LIKE ?
      OR t.kode_tagihan LIKE ?
      OR m.nama_bank LIKE ?
      OR m.nama_metode LIKE ?
    )`);

    const search = `%${keyword}%`;

    values.push(search, search, search, search);
  }

  const where = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const [pembayaran] = await pool.execute(
    `SELECT
      p.id,
      p.jumlah_bayar,
      p.tanggal_bayar,
      p.status,
      p.bukti_transfer,
      p.catatan,
      t.kode_tagihan,
      t.bulan,
      t.tahun,
      t.jumlah_tagihan,
      u.nama AS nama_penghuni,
      u.email,
      m.nama_metode,
      m.nama_bank,
      m.nomor_rekening
    FROM pembayaran p
    INNER JOIN tagihan t ON t.id = p.tagihan_id
    INNER JOIN penghuni ph ON ph.id = t.penghuni_id
    INNER JOIN users u ON u.id = ph.user_id
    INNER JOIN metode_pembayaran m ON m.id = p.metode_id
    ${where}
    ORDER BY
      CASE WHEN p.status = 'menunggu' THEN 0 ELSE 1 END,
      p.tanggal_bayar DESC`,
    values
  );

  const [stats] = await pool.execute(`
    SELECT
      COUNT(*) AS total,
      SUM(status = 'menunggu') AS menunggu,
      SUM(status = 'disetujui') AS disetujui,
      SUM(status = 'ditolak') AS ditolak,
      SUM(
        CASE
          WHEN status = 'disetujui' THEN jumlah_bayar
          ELSE 0
        END
      ) AS total_pemasukan
    FROM pembayaran
  `);

  const statistik = stats[0];

  return (
    <div className="container-fluid py-3">

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Management Pembayaran</h3>
          <p className="text-muted mb-0">
            Monitoring dan verifikasi pembayaran penghuni kos.
          </p>
        </div>

        <div className="badge text-bg-light border p-2">
          <i className="bi bi-calendar3 me-2"></i>
          Riwayat Pembayaran
        </div>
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
            label: "Total Transaksi",
            value: statistik.total || 0,
            icon: "bi-wallet2",
            color: "primary",
          },
          {
            label: "Menunggu Verifikasi",
            value: statistik.menunggu || 0,
            icon: "bi-clock-history",
            color: "warning",
          },
          {
            label: "Pembayaran Disetujui",
            value: statistik.disetujui || 0,
            icon: "bi-check-circle",
            color: "success",
          },
          {
            label: "Total Pemasukan",
            value: rupiah(statistik.total_pemasukan),
            icon: "bi-cash-stack",
            color: "success",
          },
        ].map((item) => (
          <div className="col-xl-3 col-md-6" key={item.label}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex align-items-center gap-3">
                <div
                  className={`rounded-3 bg-${item.color}-subtle text-${item.color} p-3`}
                >
                  <i className={`bi ${item.icon} fs-3`}></i>
                </div>
                <div>
                  <div className="small text-muted">{item.label}</div>
                  <div className="fw-bold fs-5">{item.value}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>

      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white py-3">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <h5 className="fw-bold mb-0">Riwayat Transaksi</h5>

            <form className="d-flex gap-2 flex-wrap">
              <input
                type="search"
                name="keyword"
                defaultValue={keyword}
                className="form-control"
                placeholder="Cari penghuni / tagihan..."
              />

              <select
                name="status"
                className="form-select"
                defaultValue={filter}
              >
                <option value="">Semua Status</option>
                <option value="menunggu">Menunggu</option>
                <option value="disetujui">Disetujui</option>
                <option value="ditolak">Ditolak</option>
              </select>

              <button className="btn btn-success">
                <i className="bi bi-search"></i>
              </button>
            </form>
          </div>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-3">Penghuni</th>
                  <th>Tagihan</th>
                  <th>Metode</th>
                  <th>Jumlah</th>
                  <th>Tanggal</th>
                  <th>Status</th>
                  <th className="text-end pe-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {pembayaran.map((item) => (
                  <tr key={item.id}>
                    <td className="ps-3">
                      <div className="fw-semibold">
                        {item.nama_penghuni}
                      </div>
                      <small className="text-muted">
                        {item.email}
                      </small>
                    </td>

                    <td>
                      <div className="fw-semibold">
                        {item.kode_tagihan}
                      </div>
                      <small className="text-muted">
                        {String(item.bulan).padStart(2, "0")}/{item.tahun}
                      </small>
                    </td>

                    <td>
                      <span className="text-uppercase fw-semibold">
                        {item.nama_metode}
                      </span>
                      {item.nama_bank && (
                        <div className="small text-muted">
                          {item.nama_bank}
                        </div>
                      )}
                    </td>

                    <td className="fw-semibold">
                      {rupiah(item.jumlah_bayar)}
                    </td>

                    <td>
                      <small>{tanggal(item.tanggal_bayar)}</small>
                    </td>

                    <td>{badgeStatus(item.status)}</td>

                    <td className="text-end pe-3">
                      <Link
                        href={`/admin/pembayaran/detail/${item.id}`}
                        className="btn btn-sm btn-outline-primary"
                      >
                        <i className="bi bi-eye me-1"></i>
                        Detail
                      </Link>
                    </td>
                  </tr>
                ))}

                {pembayaran.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-5">
                      <i className="bi bi-receipt fs-1 text-muted"></i>
                      <p className="text-muted mt-2 mb-0">
                        Tidak ada transaksi pembayaran.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

          </div>
        </div>

        <div className="card-footer bg-white">
          <small className="text-muted">
            Menampilkan {pembayaran.length} transaksi.
          </small>
        </div>

      </div>

    </div>
  );
}