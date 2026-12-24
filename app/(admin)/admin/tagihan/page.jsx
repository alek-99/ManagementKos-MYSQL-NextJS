
import Link from "next/link";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { deleteTagihan } from "@/app/actions/admin/tagihan";
import TagihanActions from "./TagihanActions";

const bulanNama = [
  "Januari", "Februari", "Maret", "April",
  "Mei", "Juni", "Juli", "Agustus",
  "September", "Oktober", "November", "Desember",
];

const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const tanggal = (value) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));

const statusInfo = {
  belum_bayar: ["Belum Bayar", "warning"],
  menunggu_verifikasi: ["Menunggu Verifikasi", "info"],
  lunas: ["Lunas", "success"],
  terlambat: ["Terlambat", "danger"],
};

export default async function TagihanPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;

  const keyword = String(params?.q || "").trim();
  const filterStatus = String(params?.status || "");
  const filterBulan = String(params?.bulan || "");
  const filterTahun = String(params?.tahun || "");

  const conditions = [];
  const values = [];

  if (keyword) {
    conditions.push(
      `(u.nama LIKE ? OR k.nomor_kamar LIKE ? OR t.kode_tagihan LIKE ?)`
    );
    values.push(`%${keyword}%`, `%${keyword}%`, `%${keyword}%`);
  }

  if (
    ["belum_bayar", "menunggu_verifikasi", "lunas", "terlambat"].includes(
      filterStatus
    )
  ) {
    if (filterStatus === "terlambat") {
      conditions.push(
        `((t.status = 'terlambat') OR (t.status = 'belum_bayar' AND t.jatuh_tempo < CURDATE()))`
      );
    } else if (filterStatus === "belum_bayar") {
      conditions.push(
        `t.status = 'belum_bayar' AND t.jatuh_tempo >= CURDATE()`
      );
    } else {
      conditions.push("t.status = ?");
      values.push(filterStatus);
    }
  }

  if (/^(0?[1-9]|1[0-2])$/.test(filterBulan)) {
    conditions.push("t.bulan = ?");
    values.push(Number(filterBulan));
  }

  if (/^\d{4}$/.test(filterTahun)) {
    conditions.push("t.tahun = ?");
    values.push(Number(filterTahun));
  }

  const where = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const [stats] = await pool.execute(`
    SELECT
      COUNT(*) AS total,
      COALESCE(SUM(CASE
        WHEN status = 'belum_bayar' AND jatuh_tempo >= CURDATE()
        THEN 1 ELSE 0 END), 0) AS belum_bayar,
      COALESCE(SUM(CASE
        WHEN status = 'menunggu_verifikasi'
        THEN 1 ELSE 0 END), 0) AS menunggu_verifikasi,
      COALESCE(SUM(CASE
        WHEN status = 'lunas'
        THEN 1 ELSE 0 END), 0) AS lunas,
      COALESCE(SUM(CASE
        WHEN status = 'terlambat'
          OR (status = 'belum_bayar' AND jatuh_tempo < CURDATE())
        THEN 1 ELSE 0 END), 0) AS terlambat,
      COALESCE(SUM(CASE
        WHEN status = 'lunas'
        THEN jumlah_tagihan ELSE 0 END), 0) AS total_lunas
    FROM tagihan
  `);

  const [tagihan] = await pool.execute(
    `SELECT
       t.id,
       t.kode_tagihan,
       t.bulan,
       t.tahun,
       t.tanggal_tagihan,
       t.jatuh_tempo,
       t.jumlah_tagihan,
       t.status,
       t.keterangan,
       u.nama AS nama_penghuni,
       u.email,
       k.nomor_kamar,
       k.nama_kamar,
       CASE
         WHEN t.status = 'belum_bayar'
           AND t.jatuh_tempo < CURDATE()
         THEN 'terlambat'
         ELSE t.status
       END AS status_tampilan
     FROM tagihan t
     INNER JOIN penghuni p ON p.id = t.penghuni_id
     INNER JOIN users u ON u.id = p.user_id
     INNER JOIN kamar k ON k.id = p.kamar_id
     ${where}
     ORDER BY t.created_at DESC
     LIMIT 100`,
    values
  );

  const s = stats[0];

  return (
    <div className="container-fluid py-3">
      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Management Tagihan</h3>
          <p className="text-secondary mb-0">
            Kelola tagihan bulanan seluruh penghuni kost.
          </p>
        </div>

        <Link
          href="/admin/tagihan/tambah"
          className="btn btn-primary"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Generate Tagihan
        </Link>
      </div>

      {/* STATISTIK */}
      <div className="row g-3 mb-4">
        <StatCard
          title="Total Tagihan"
          value={s.total}
          icon="bi-receipt"
          color="primary"
        />
        <StatCard
          title="Belum Bayar"
          value={s.belum_bayar}
          icon="bi-clock-history"
          color="warning"
        />
        <StatCard
          title="Menunggu Verifikasi"
          value={s.menunggu_verifikasi}
          icon="bi-hourglass-split"
          color="info"
        />
        <StatCard
          title="Lunas"
          value={s.lunas}
          icon="bi-check-circle"
          color="success"
        />
        <StatCard
          title="Terlambat"
          value={s.terlambat}
          icon="bi-exclamation-circle"
          color="danger"
        />
      </div>

      {/* TOTAL PEMBAYARAN */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <div className="text-secondary small mb-1">
              Total nominal tagihan yang telah lunas
            </div>
            <h4 className="fw-bold text-success mb-0">
              {rupiah(s.total_lunas)}
            </h4>
          </div>
          <div className="rounded-circle bg-success-subtle p-3">
            <i className="bi bi-wallet2 fs-3 text-success"></i>
          </div>
        </div>
      </div>

      {/* FILTER */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <form
            method="GET"
            className="row g-2 align-items-end"
          >
            <div className="col-lg-4">
              <label className="form-label small fw-semibold">
                Pencarian
              </label>
              <input
                name="q"
                defaultValue={keyword}
                className="form-control"
                placeholder="Nama, nomor kamar, kode tagihan..."
              />
            </div>

            <div className="col-lg-2 col-md-4">
              <label className="form-label small fw-semibold">
                Status
              </label>
              <select
                name="status"
                defaultValue={filterStatus}
                className="form-select"
              >
                <option value="">Semua Status</option>
                <option value="belum_bayar">Belum Bayar</option>
                <option value="menunggu_verifikasi">Menunggu Verifikasi</option>
                <option value="lunas">Lunas</option>
                <option value="terlambat">Terlambat</option>
              </select>
            </div>

            <div className="col-lg-2 col-md-4">
              <label className="form-label small fw-semibold">
                Bulan
              </label>
              <select
                name="bulan"
                defaultValue={filterBulan}
                className="form-select"
              >
                <option value="">Semua Bulan</option>
                {bulanNama.map((nama, i) => (
                  <option key={i} value={i + 1}>
                    {nama}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-lg-2 col-md-4">
              <label className="form-label small fw-semibold">
                Tahun
              </label>
              <input
                name="tahun"
                type="number"
                defaultValue={filterTahun}
                className="form-control"
                placeholder="2026"
              />
            </div>

            <div className="col-lg-2 d-flex gap-2">
              <button className="btn btn-primary flex-fill">
                <i className="bi bi-search me-1"></i>
                Filter
              </button>
              <Link
                href="/admin/tagihan"
                className="btn btn-light border"
                title="Reset filter"
              >
                <i className="bi bi-arrow-counterclockwise"></i>
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* TABEL */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <div>
            <h5 className="fw-bold mb-0">Daftar Tagihan</h5>
            <small className="text-secondary">
              Menampilkan maksimal 100 data
            </small>
          </div>
          <span className="badge text-bg-primary">
            {tagihan.length} Data
          </span>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="ps-3">Penghuni</th>
                <th>Kamar</th>
                <th>Periode</th>
                <th>Nominal</th>
                <th>Jatuh Tempo</th>
                <th>Status</th>
                <th className="text-end pe-3">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {tagihan.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    <i className="bi bi-receipt fs-1 text-secondary"></i>
                    <p className="fw-semibold mt-2 mb-1">
                      Belum ada data tagihan
                    </p>
                    <small className="text-secondary">
                      Silakan generate tagihan untuk membuat data baru.
                    </small>
                  </td>
                </tr>
              ) : (
                tagihan.map((item) => {
                  const [label, color] =
                    statusInfo[item.status_tampilan] ||
                    ["Tidak diketahui", "secondary"];

                  return (
                    <tr key={item.id}>
                      <td className="ps-3">
                        <div className="fw-semibold">
                          {item.nama_penghuni}
                        </div>
                        <small className="text-secondary">
                          {item.kode_tagihan}
                        </small>
                      </td>

                      <td>
                        <span className="badge bg-light text-dark border">
                          {item.nomor_kamar}
                        </span>
                        <div className="small text-secondary">
                          {item.nama_kamar || "-"}
                        </div>
                      </td>

                      <td>
                        <div className="fw-semibold">
                          {bulanNama[item.bulan - 1]}
                        </div>
                        <small className="text-secondary">
                          {item.tahun}
                        </small>
                      </td>

                      <td className="fw-semibold">
                        {rupiah(item.jumlah_tagihan)}
                      </td>

                      <td>
                        <div>{tanggal(item.jatuh_tempo)}</div>
                        <small className="text-secondary">
                          Tagihan: {tanggal(item.tanggal_tagihan)}
                        </small>
                      </td>

                      <td>
                        <span className={`badge text-bg-${color}`}>
                          {label}
                        </span>
                      </td>

                      <td className="text-end pe-3">
                        <TagihanActions
                          id={item.id}
                          status={item.status_tampilan}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="col-xl col-md-4 col-6">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <div className="small text-secondary mb-2">
                {title}
              </div>
              <h3 className="fw-bold mb-0">
                {Number(value || 0).toLocaleString("id-ID")}
              </h3>
            </div>
            <div className={`rounded-3 bg-${color}-subtle p-2`}>
              <i className={`bi ${icon} fs-4 text-${color}`}></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
