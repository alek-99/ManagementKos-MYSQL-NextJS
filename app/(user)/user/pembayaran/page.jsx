
import Link from "next/link";
import {
  getUserBills,
  getActivePaymentMethods,
} from "@/app/actions/user/modules";
import PaymentForm from "@/components/user/PaymentForm";


export default async function PembayaranPage({ searchParams }) {
  const params = await searchParams;

  const [allBills, methods] = await Promise.all([
    getUserBills(),
    getActivePaymentMethods(),
  ]);

  const bills = allBills.filter(item =>
    ["belum_bayar", "terlambat"].includes(item.status)
  );

  const selectedBill = bills.find(
    item => String(item.id) === String(params?.tagihan)
  ) || null;

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Pembayaran</h4>
        <p className="text-muted small mb-0">
          Lakukan pembayaran tagihan kos Anda.
        </p>
      </div>

      {bills.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <i className="bi bi-check-circle-fill fs-1 text-success"></i>
            <h5 className="fw-bold mt-3">Tidak Ada Tagihan Aktif</h5>
            <p className="text-muted">
              Semua tagihan Anda sudah lunas atau sedang diproses.
            </p>
            <Link
              href="/user/riwayat-pembayaran"
              className="btn btn-outline-success btn-sm"
            >
              Lihat Riwayat Pembayaran
            </Link>
          </div>
        </div>
      ) : methods.length === 0 ? (
        <div className="alert alert-warning">
          Belum ada metode pembayaran aktif. Silakan hubungi administrator.
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 p-3">
                <h6 className="fw-bold mb-0">
                  <i className="bi bi-wallet2 text-success me-2"></i>
                  Form Pembayaran
                </h6>
              </div>

              <div className="card-body p-4">
                <PaymentForm
                  bills={bills}
                  methods={methods}
                  selectedBill={selectedBill}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 shadow-sm mb-3">
              <div className="card-header bg-white border-0 p-3">
                <h6 className="fw-bold mb-0">
                  Tagihan yang Belum Dibayar
                </h6>
              </div>

              <div className="card-body">
                {bills.map(item => (
                  <div
                    key={item.id}
                    className="border-bottom pb-3 mb-3"
                  >
                    <div className="d-flex justify-content-between gap-2">
                      <strong className="small">
                        {item.kode_tagihan}
                      </strong>
                      <span className="badge bg-warning-subtle text-warning">
                        {item.status}
                      </span>
                    </div>

                    <small className="text-muted">
                      Periode {item.bulan}/{item.tahun}
                    </small>

                    <h6 className="fw-bold text-success mt-2 mb-2">
                      {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        maximumFractionDigits: 0,
                      }).format(Number(item.jumlah_tagihan))}
                    </h6>

                    <Link
                      href={`/user/pembayaran?tagihan=${item.id}`}
                      className="small text-success text-decoration-none"
                    >
                      Pilih tagihan ini
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="alert alert-info border-0 small">
              <i className="bi bi-info-circle me-2"></i>
              Pembayaran akan berstatus menunggu sampai diverifikasi
              oleh administrator kos.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
