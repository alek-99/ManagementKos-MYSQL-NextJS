
import Link from "next/link";
import { getUserDashboardData } from "@/app/actions/user/dashboard";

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
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

function bulan(value) {
  const names = [
    "",
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  return names[Number(value)] || "-";
}

function badgeTagihan(status, jatuhTempo) {
  if (
    ["belum_bayar", "menunggu_verifikasi"].includes(status) &&
    jatuhTempo &&
    new Date(jatuhTempo).getTime() <
      new Date(new Date().toDateString()).getTime()
  ) {
    return {
      label: "Terlambat",
      color: "danger",
    };
  }

  const data = {
    belum_bayar: {
      label: "Belum Bayar",
      color: "warning",
    },
    menunggu_verifikasi: {
      label: "Menunggu Verifikasi",
      color: "info",
    },
    lunas: {
      label: "Lunas",
      color: "success",
    },
    terlambat: {
      label: "Terlambat",
      color: "danger",
    },
  };

  return data[status] || {
    label: status,
    color: "secondary",
  };
}

function badgePembayaran(status) {
  const data = {
    menunggu: {
      label: "Menunggu",
      color: "warning",
    },
    disetujui: {
      label: "Disetujui",
      color: "success",
    },
    ditolak: {
      label: "Ditolak",
      color: "danger",
    },
  };

  return data[status] || {
    label: status,
    color: "secondary",
  };
}

function StatCard({
  title,
  value,
  icon,
  color,
  description,
}) {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body p-3 p-lg-4">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <div className="text-muted small mb-2">
              {title}
            </div>

            <h3 className="fw-bold mb-1 text-dark">
              {value}
            </h3>

            <small className="text-muted">
              {description}
            </small>
          </div>

          <div
            className={`rounded-3 bg-${color}-subtle text-${color} d-flex align-items-center justify-content-center`}
            style={{
              width: 48,
              height: 48,
              fontSize: 21,
            }}
          >
            <i className={`bi ${icon}`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function UserDashboardPage() {
  const data = await getUserDashboardData();

  const {
    session,
    penghuni,
    stats,
    tagihanTerbaru,
    pembayaranTerbaru,
    notifikasiTerbaru,
    jumlahNotifikasi,
  } = data;

  const persentaseLunas =
    Number(stats.total_tagihan) > 0
      ? Math.round(
          (Number(stats.total_lunas) /
            Number(stats.total_tagihan)) *
            100
        )
      : 0;

  return (
    <div>
      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">
            Dashboard
          </h4>

          <p className="text-muted small mb-0">
            Ringkasan informasi dan aktivitas hunian Anda.
          </p>
        </div>

        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-success-subtle text-success px-3 py-2">
            <i className="bi bi-circle-fill me-1"></i>
            Akun Aktif
          </span>

          <Link
            href="/user/notifikasi"
            className="btn btn-outline-success btn-sm position-relative"
          >
            <i className="bi bi-bell me-1"></i>
            Notifikasi

            {jumlahNotifikasi > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {jumlahNotifikasi}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* GREETING */}
      <div
        className="card border-0 shadow-sm mb-4 overflow-hidden"
        style={{
          background: "linear-gradient(110deg, #145c3b, #198754)",
        }}
      >
        <div className="card-body p-4 p-lg-5 text-white">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge bg-white text-success mb-3">
                PORTAL PENGHUNI
              </span>

              <h3 className="fw-bold mb-2">
                Selamat datang, {session.nama}!
              </h3>

              <p className="mb-3 opacity-75">
                Selamat datang di portal penghuni kos.
                Pantau informasi kamar, tagihan, dan pembayaran
                Anda dengan mudah melalui dashboard ini.
              </p>

              <div className="d-flex flex-wrap gap-2">
                <Link
                  href="/user/tagihan"
                  className="btn btn-light text-success fw-semibold btn-sm"
                >
                  <i className="bi bi-receipt me-1"></i>
                  Lihat Tagihan
                </Link>

                <Link
                  href="/user/pembayaran"
                  className="btn btn-outline-light btn-sm"
                >
                  <i className="bi bi-wallet2 me-1"></i>
                  Bayar Sekarang
                </Link>
              </div>
            </div>

            <div className="col-lg-4 text-lg-end d-none d-lg-block">
              <i
                className="bi bi-house-heart"
                style={{
                  fontSize: 110,
                  opacity: 0.25,
                }}
              ></i>
            </div>
          </div>
        </div>
      </div>

      {/* EMPTY TENANT */}
      {!penghuni && (
        <div className="alert alert-warning border-0 shadow-sm">
          <div className="d-flex gap-3">
            <i className="bi bi-exclamation-triangle fs-4"></i>

            <div>
              <h6 className="fw-bold">
                Data penghuni belum tersedia
              </h6>

              <p className="mb-0 small">
                Akun Anda belum terhubung dengan data penghuni
                yang aktif. Silakan hubungi administrator kos.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* STATISTIK */}
      <div className="mb-3">
        <h6 className="fw-bold text-dark mb-3">
          Ringkasan Keuangan
        </h6>

        <div className="row g-3">
          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Total Tagihan"
              value={stats.total_tagihan}
              icon="bi-receipt"
              color="primary"
              description="Seluruh tagihan Anda"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Tagihan Lunas"
              value={stats.total_lunas}
              icon="bi-check-circle"
              color="success"
              description="Tagihan telah lunas"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Belum Dibayar"
              value={stats.total_belum_bayar}
              icon="bi-hourglass-split"
              color="warning"
              description="Menunggu penyelesaian"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Tagihan Terlambat"
              value={stats.total_terlambat}
              icon="bi-exclamation-circle"
              color="danger"
              description="Perlu segera diperhatikan"
            />
          </div>
        </div>
      </div>

      {/* STATISTIK PEMBAYARAN */}
      <div className="row g-3 mb-4 mt-1">
        <div className="col-md-6">
          <StatCard
            title="Total Pembayaran"
            value={stats.total_pembayaran}
            icon="bi-wallet"
            color="info"
            description="Jumlah transaksi pembayaran"
          />
        </div>

        <div className="col-md-6">
          <StatCard
            title="Total Pembayaran Disetujui"
            value={rupiah(stats.total_nominal_lunas)}
            icon="bi-cash-stack"
            color="success"
            description="Akumulasi pembayaran yang disetujui"
          />
        </div>
      </div>

      <div className="row g-3 mb-4">
        {/* INFORMASI KAMAR */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 p-3">
              <div className="d-flex justify-content-between align-items-center">
                <h6 className="fw-bold mb-0">
                  <i className="bi bi-door-open text-success me-2"></i>
                  Informasi Kamar
                </h6>

                <Link
                  href="/user/kamar"
                  className="text-success small text-decoration-none"
                >
                  Detail <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>

            <div className="card-body p-3">
              {penghuni ? (
                <>
                  <div className="bg-success-subtle rounded-3 p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <small className="text-muted">
                          Nomor Kamar
                        </small>

                        <h2 className="fw-bold text-success mb-0">
                          {penghuni.nomor_kamar || "-"}
                        </h2>
                      </div>

                      <i className="bi bi-house-door text-success fs-1"></i>
                    </div>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted">
                      Nama Kamar
                    </small>

                    <div className="fw-semibold">
                      {penghuni.nama_kamar || "-"}
                    </div>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted">
                      Harga Sewa Bulanan
                    </small>

                    <div className="fw-bold text-success">
                      {rupiah(penghuni.harga_bulanan)}
                    </div>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted">
                      Tanggal Masuk
                    </small>

                    <div className="fw-semibold">
                      {tanggal(penghuni.tanggal_masuk)}
                    </div>
                  </div>

                  <div>
                    <small className="text-muted">
                      Fasilitas
                    </small>

                    <p className="small mb-0 mt-1">
                      {penghuni.fasilitas || "Belum ada informasi fasilitas"}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center py-4 text-muted">
                  <i className="bi bi-house-x fs-1"></i>
                  <p className="small mt-2 mb-0">
                    Belum ada kamar terdaftar.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* PROGRESS PEMBAYARAN */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 p-3">
              <h6 className="fw-bold mb-0">
                <i className="bi bi-graph-up-arrow text-success me-2"></i>
                Statistik Pembayaran
              </h6>
            </div>

            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-semibold">
                  Penyelesaian Tagihan
                </span>

                <span className="fw-bold text-success">
                  {persentaseLunas}%
                </span>
              </div>

              <div
                className="progress mb-4"
                style={{ height: 12 }}
              >
                <div
                  className="progress-bar bg-success"
                  role="progressbar"
                  style={{ width: `${persentaseLunas}%` }}
                  aria-valuenow={persentaseLunas}
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>

              <div className="row g-3">
                <div className="col-6">
                  <div className="bg-light rounded-3 p-3">
                    <small className="text-muted">
                      Tagihan Lunas
                    </small>

                    <h4 className="fw-bold text-success mb-0">
                      {stats.total_lunas}
                    </h4>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-light rounded-3 p-3">
                    <small className="text-muted">
                      Menunggu Verifikasi
                    </small>

                    <h4 className="fw-bold text-warning mb-0">
                      {stats.total_menunggu}
                    </h4>
                  </div>
                </div>

                <div className="col-12">
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <span className="small text-muted">
                      Total tagihan
                    </span>

                    <strong>
                      {stats.total_tagihan}
                    </strong>
                  </div>

                  <div className="d-flex justify-content-between border-bottom py-2">
                    <span className="small text-muted">
                      Total transaksi
                    </span>

                    <strong>
                      {stats.total_pembayaran}
                    </strong>
                  </div>

                  <div className="d-flex justify-content-between py-2">
                    <span className="small text-muted">
                      Total pembayaran disetujui
                    </span>

                    <strong className="text-success">
                      {rupiah(stats.total_nominal_lunas)}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TAGIHAN TERBARU */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-white border-0 p-3">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="fw-bold mb-0">
              <i className="bi bi-receipt text-success me-2"></i>
              Tagihan Terbaru
            </h6>

            <Link
              href="/user/tagihan"
              className="text-success text-decoration-none small"
            >
              Lihat Semua
              <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="px-3">Kode Tagihan</th>
                <th>Periode</th>
                <th>Jatuh Tempo</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th className="text-end px-3">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {tagihanTerbaru.length > 0 ? (
                tagihanTerbaru.map((item) => {
                  const status = badgeTagihan(
                    item.status,
                    item.jatuh_tempo
                  );

                  return (
                    <tr key={item.id}>
                      <td className="px-3 fw-semibold">
                        {item.kode_tagihan}
                      </td>

                      <td>
                        {bulan(item.bulan)} {item.tahun}
                      </td>

                      <td>
                        {tanggal(item.jatuh_tempo)}
                      </td>

                      <td className="fw-semibold">
                        {rupiah(item.jumlah_tagihan)}
                      </td>

                      <td>
                        <span className={`badge bg-${status.color}-subtle text-${status.color}`}>
                          {status.label}
                        </span>
                      </td>

                      <td className="text-end px-3">
                        <Link
                          href={`/user/tagihan/${item.id}`}
                          className="btn btn-sm btn-light text-success"
                          title="Detail tagihan"
                        >
                          <i className="bi bi-eye"></i>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    Belum ada tagihan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PEMBAYARAN TERBARU DAN NOTIFIKASI */}
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 p-3">
              <div className="d-flex justify-content-between align-items-center">
                <h6 className="fw-bold mb-0">
                  <i className="bi bi-wallet2 text-success me-2"></i>
                  Pembayaran Terbaru
                </h6>

                <Link
                  href="/user/riwayat-pembayaran"
                  className="text-success small text-decoration-none"
                >
                  Lihat Semua
                </Link>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-3">Tagihan</th>
                    <th>Metode</th>
                    <th>Jumlah</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {pembayaranTerbaru.length > 0 ? (
                    pembayaranTerbaru.map((item) => {
                      const status = badgePembayaran(item.status);

                      return (
                        <tr key={item.id}>
                          <td className="px-3">
                            <div className="fw-semibold small">
                              {item.kode_tagihan || "-"}
                            </div>

                            <small className="text-muted">
                              {tanggal(item.tanggal_bayar)}
                            </small>
                          </td>

                          <td className="small text-capitalize">
                            {item.nama_metode || "-"}
                          </td>

                          <td className="fw-semibold small">
                            {rupiah(item.jumlah_bayar)}
                          </td>

                          <td>
                            <span className={`badge bg-${status.color}-subtle text-${status.color}`}>
                              {status.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="text-center text-muted py-4 small"
                      >
                        Belum ada riwayat pembayaran.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* NOTIFIKASI */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 p-3">
              <div className="d-flex justify-content-between align-items-center">
                <h6 className="fw-bold mb-0">
                  <i className="bi bi-bell text-success me-2"></i>
                  Notifikasi Terbaru
                </h6>

                <Link
                  href="/user/notifikasi"
                  className="text-success small text-decoration-none"
                >
                  Semua
                </Link>
              </div>
            </div>

            <div className="card-body p-3">
              {notifikasiTerbaru.length > 0 ? (
                notifikasiTerbaru.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex gap-3 border-bottom pb-3 mb-3"
                  >
                    <div
                      className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: 38,
                        height: 38,
                      }}
                    >
                      <i className="bi bi-bell"></i>
                    </div>

                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between gap-2">
                        <strong className="small">
                          {item.judul}
                        </strong>

                        {item.status === "belum_dibaca" && (
                          <span
                            className="rounded-circle bg-danger flex-shrink-0"
                            style={{
                              width: 8,
                              height: 8,
                            }}
                          ></span>
                        )}
                      </div>

                      <p className="text-muted small mb-1">
                        {item.pesan}
                      </p>

                      <small className="text-muted">
                        {tanggal(item.created_at)}
                      </small>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted">
                  <i className="bi bi-bell-slash fs-2"></i>
                  <p className="small mt-2 mb-0">
                    Tidak ada notifikasi.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
