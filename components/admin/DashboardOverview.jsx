"use client";

export default function DashboardOverview({ stats }) {
  const kamar = stats.kamar;
  const tagihan = stats.tagihan;

  const occupancy = kamar.total > 0
    ? Math.round((kamar.terisi / kamar.total) * 100)
    : 0;

  const invoiceTotal =
    Number(tagihan.belum_bayar) +
    Number(tagihan.menunggu_verifikasi) +
    Number(tagihan.lunas) +
    Number(tagihan.terlambat);

  const items = [
    {
      label: "Lunas",
      value: Number(tagihan.lunas),
      color: "success",
    },
    {
      label: "Belum Bayar",
      value: Number(tagihan.belum_bayar),
      color: "warning",
    },
    {
      label: "Menunggu Verifikasi",
      value: Number(tagihan.menunggu_verifikasi),
      color: "info",
    },
    {
      label: "Terlambat",
      value: Number(tagihan.terlambat),
      color: "danger",
    },
  ];

  return (
    <div className="row g-3 mb-4">
      <div className="col-12 col-lg-5">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h6 className="fw-bold mb-1">Okupansi Kamar</h6>
            <small className="text-secondary">
              Ringkasan penggunaan kamar kos
            </small>
          </div>

          <div className="card-body px-4">
            <div className="d-flex justify-content-between align-items-end mb-2">
              <h2 className="fw-bold mb-0">
                {occupancy}%
              </h2>
              <small className="text-secondary">
                {kamar.terisi} dari {kamar.total} kamar
              </small>
            </div>

            <div className="progress mb-4" style={{ height: 10 }}>
              <div
                className="progress-bar bg-success"
                style={{ width: `${occupancy}%` }}
              />
            </div>

            {[
              ["Kamar Terisi", kamar.terisi, "success"],
              ["Kamar Tersedia", kamar.tersedia, "primary"],
              ["Dalam Perbaikan", kamar.perbaikan, "warning"],
            ].map(([label, value, color]) => (
              <div
                key={label}
                className="d-flex justify-content-between mb-3"
              >
                <span className="small text-secondary">
                  <span className={`badge bg-${color} me-2`}>&nbsp;</span>
                  {label}
                </span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-7">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h6 className="fw-bold mb-1">Status Tagihan</h6>
            <small className="text-secondary">
              Distribusi status tagihan penghuni
            </small>
          </div>

          <div className="card-body px-4">
            {items.map((item) => {
              const percentage = invoiceTotal > 0
                ? (item.value / invoiceTotal) * 100
                : 0;

              return (
                <div key={item.label} className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small fw-medium">
                      {item.label}
                    </span>
                    <span className="small text-secondary">
                      {item.value} ({Math.round(percentage)}%)
                    </span>
                  </div>

                  <div className="progress" style={{ height: 8 }}>
                    <div
                      className={`progress-bar bg-${item.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}