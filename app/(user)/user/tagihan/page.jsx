
import Link from "next/link";
import { getUserBills } from "@/app/actions/user/modules";

const bulan = [
  "Januari", "Februari", "Maret", "April",
  "Mei", "Juni", "Juli", "Agustus",
  "September", "Oktober", "November", "Desember",
];

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function tanggal(value) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

function statusInfo(status, overdue) {
  if (overdue) {
    return ["Terlambat", "danger"];
  }

  const values = {
    belum_bayar: ["Belum Bayar", "warning"],
    menunggu_verifikasi: ["Menunggu Verifikasi", "info"],
    lunas: ["Lunas", "success"],
    terlambat: ["Terlambat", "danger"],
  };

  return values[status] || [status, "secondary"];
}

export default async function TagihanPage({ searchParams }) {
  const params = await searchParams;

  const filters = {
    status: params?.status || "",
    bulan: params?.bulan || "",
    tahun: params?.tahun || "",
  };

  const bills = await getUserBills(filters);

  const total = bills.reduce(
    (sum, item) => sum + Number(item.jumlah_tagihan),
    0
  );

  const belumBayar = bills.filter(
    item => ["belum_bayar", "terlambat"].includes(item.status) ||
      Number(item.is_terlambat)
  ).length;

  const lunas = bills.filter(item => item.status === "lunas").length;

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Tagihan Saya</h4>
        <p className="text-muted small mb-0">
          Kelola dan pantau seluruh tagihan sewa kamar Anda.
        </p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Total Tagihan</small>
              <h4 className="fw-bold mt-2 mb-0">{rupiah(total)}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Belum Lunas / Terlambat</small>
              <h4 className="fw-bold text-warning mt-2 mb-0">
                {belumBayar}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Tagihan Lunas</small>
              <h4 className="fw-bold text-success mt-2 mb-0">
                {lunas}
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 p-3">
          <div className="d-flex justify-content-between flex-wrap gap-2">
            <h6 className="fw-bold mb-0">Daftar Tagihan</h6>

            <span className="badge bg-success-subtle text-success">
              {bills.length} Tagihan
            </span>
          </div>
        </div>

        <div className="card-body border-bottom">
          <form method="GET" className="row g-2">
            <div className="col-md-3">
              <select
                name="status"
                defaultValue={filters.status}
                className="form-select form-select-sm"
              >
                <option value="">Semua Status</option>
                <option value="belum_bayar">Belum Bayar</option>
                <option value="menunggu_verifikasi">Menunggu Verifikasi</option>
                <option value="lunas">Lunas</option>
                <option value="terlambat">Terlambat</option>
              </select>
            </div>

            <div className="col-md-3">
              <select
                name="bulan"
                defaultValue={filters.bulan}
                className="form-select form-select-sm"
              >
                <option value="">Semua Bulan</option>
                {bulan.map((name, index) => (
                  <option key={index} value={index + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <input
                type="number"
                name="tahun"
                defaultValue={filters.tahun}
                placeholder="Tahun"
                className="form-control form-control-sm"
                min="2000"
                max="2100"
              />
            </div>

            <div className="col-md-3 d-flex gap-2">
              <button className="btn btn-success btn-sm flex-grow-1">
                <i className="bi bi-search me-1"></i>
                Filter
              </button>

              <Link
                href="/user/tagihan"
                className="btn btn-light btn-sm"
              >
                Reset
              </Link>
            </div>
          </form>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="px-3">Kode Tagihan</th>
                <th>Periode</th>
                <th>Tanggal Tagihan</th>
                <th>Jatuh Tempo</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th className="text-end px-3">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {bills.length ? bills.map(item => {
                const [label, color] = statusInfo(
                  item.status,
                  Number(item.is_terlambat)
                );

                return (
                  <tr key={item.id}>
                    <td className="px-3 fw-semibold">
                      {item.kode_tagihan}
                    </td>
                    <td>
                      {bulan[Number(item.bulan) - 1]} {item.tahun}
                    </td>
                    <td>{tanggal(item.tanggal_tagihan)}</td>
                    <td>{tanggal(item.jatuh_tempo)}</td>
                    <td className="fw-semibold">
                      {rupiah(item.jumlah_tagihan)}
                    </td>
                    <td>
                      <span className={`badge bg-${color}-subtle text-${color}`}>
                        {label}
                      </span>
                    </td>
                    <td className="text-end px-3">
                      <Link
                        href={`/user/tagihan/${item.id}`}
                        className="btn btn-sm btn-outline-success"
                      >
                        <i className="bi bi-eye me-1"></i>
                        Detail
                      </Link>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    <i className="bi bi-receipt fs-1 text-muted"></i>
                    <p className="text-muted mt-2 mb-0">
                      Tidak ada tagihan ditemukan.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
