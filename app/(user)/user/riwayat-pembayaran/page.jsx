
import Link from "next/link";
import { getUserPaymentHistory } from "@/app/actions/user/modules";

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function tanggal(value) {
  return new Date(value).toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  });
}

function statusInfo(status) {
  return {
    menunggu: ["Menunggu Verifikasi", "warning"],
    disetujui: ["Disetujui", "success"],
    ditolak: ["Ditolak", "danger"],
  }[status] || [status, "secondary"];
}

export default async function RiwayatPembayaranPage() {
  const payments = await getUserPaymentHistory();

  const totalDisetujui = payments
    .filter(item => item.status === "disetujui")
    .reduce((sum, item) => sum + Number(item.jumlah_bayar), 0);

  const menunggu = payments.filter(
    item => item.status === "menunggu"
  ).length;

  const ditolak = payments.filter(
    item => item.status === "ditolak"
  ).length;

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Riwayat Pembayaran</h4>
        <p className="text-muted small mb-0">
          Seluruh transaksi pembayaran yang pernah Anda lakukan.
        </p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Total Disetujui</small>
              <h5 className="fw-bold text-success mt-2 mb-0">
                {rupiah(totalDisetujui)}
              </h5>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Menunggu Verifikasi</small>
              <h4 className="fw-bold text-warning mt-2 mb-0">
                {menunggu}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Ditolak</small>
              <h4 className="fw-bold text-danger mt-2 mb-0">
                {ditolak}
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 p-3">
          <h6 className="fw-bold mb-0">Daftar Transaksi</h6>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="px-3">Tanggal</th>
                <th>Kode Tagihan</th>
                <th>Metode</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th>Catatan Admin</th>
                <th>Bukti</th>
              </tr>
            </thead>

            <tbody>
              {payments.length ? payments.map(item => {
                const [label, color] = statusInfo(item.status);

                return (
                  <tr key={item.id}>
                    <td className="px-3 small">
                      {tanggal(item.tanggal_bayar)}
                    </td>

                    <td className="fw-semibold small">
                      {item.kode_tagihan}
                    </td>

                    <td className="text-capitalize small">
                      {item.nama_metode}
                      {item.nama_bank && (
                        <div className="text-muted">
                          {item.nama_bank}
                        </div>
                      )}
                    </td>

                    <td className="fw-semibold small">
                      {rupiah(item.jumlah_bayar)}
                    </td>

                    <td>
                      <span className={`badge bg-${color}-subtle text-${color}`}>
                        {label}
                      </span>
                    </td>

                    <td className="small text-muted" style={{ minWidth: 150 }}>
                      {item.catatan_admin || "-"}
                    </td>

                    <td>
                      {item.bukti_transfer ? (
                        <span className="small text-success">
                          <i className="bi bi-file-earmark-image me-1"></i>
                          Tersimpan
                        </span>
                      ) : "-"}
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    <i className="bi bi-clock-history fs-1 text-muted"></i>
                    <p className="text-muted mt-2 mb-0">
                      Belum ada riwayat pembayaran.
                    </p>
                    <Link
                      href="/user/pembayaran"
                      className="btn btn-success btn-sm mt-3"
                    >
                      Lakukan Pembayaran
                    </Link>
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
