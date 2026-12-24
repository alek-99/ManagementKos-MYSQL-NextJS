
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserBillDetail } from "@/app/actions/user/modules";

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

export default async function DetailTagihanPage({ params }) {
  const { id } = await params;
  const bill = await getUserBillDetail(id);

  if (!bill) notFound();

  const overdue =
    ["belum_bayar", "menunggu_verifikasi"].includes(bill.status) &&
    new Date(bill.jatuh_tempo).getTime() <
      new Date(new Date().toDateString()).getTime();

  const label = overdue
    ? "Terlambat"
    : {
        belum_bayar: "Belum Bayar",
        menunggu_verifikasi: "Menunggu Verifikasi",
        lunas: "Lunas",
        terlambat: "Terlambat",
      }[bill.status];

  const color = overdue
    ? "danger"
    : {
        belum_bayar: "warning",
        menunggu_verifikasi: "info",
        lunas: "success",
        terlambat: "danger",
      }[bill.status] || "secondary";

  return (
    <div>
      <div className="mb-4">
        <Link
          href="/user/tagihan"
          className="text-success text-decoration-none small"
        >
          <i className="bi bi-arrow-left me-1"></i>
          Kembali ke Tagihan
        </Link>
        <h4 className="fw-bold mt-2 mb-0">Detail Tagihan</h4>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white p-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <small className="text-muted">Kode Tagihan</small>
              <h5 className="fw-bold mb-0">{bill.kode_tagihan}</h5>
            </div>
            <span className={`badge bg-${color}-subtle text-${color} px-3 py-2`}>
              {label}
            </span>
          </div>
        </div>

        <div className="card-body p-4">
          <div className="row g-4">
            <div className="col-md-6">
              <small className="text-muted">Nomor Kamar</small>
              <h6 className="fw-semibold">{bill.nomor_kamar || "-"}</h6>
            </div>

            <div className="col-md-6">
              <small className="text-muted">Periode</small>
              <h6 className="fw-semibold">
                {bill.bulan}/{bill.tahun}
              </h6>
            </div>

            <div className="col-md-6">
              <small className="text-muted">Tanggal Tagihan</small>
              <h6 className="fw-semibold">
                {new Date(bill.tanggal_tagihan).toLocaleDateString("id-ID")}
              </h6>
            </div>

            <div className="col-md-6">
              <small className="text-muted">Jatuh Tempo</small>
              <h6 className="fw-semibold">
                {new Date(bill.jatuh_tempo).toLocaleDateString("id-ID")}
              </h6>
            </div>
          </div>

          <hr />

          <div className="bg-success-subtle rounded-3 p-4">
            <small className="text-muted">Total Tagihan</small>
            <h2 className="fw-bold text-success mb-0">
              {rupiah(bill.jumlah_tagihan)}
            </h2>
          </div>

          {bill.keterangan && (
            <div className="mt-4">
              <h6 className="fw-bold">Keterangan</h6>
              <p className="text-muted mb-0">{bill.keterangan}</p>
            </div>
          )}

          {["belum_bayar", "terlambat"].includes(bill.status) && (
            <div className="mt-4">
              <Link
                href={`/user/pembayaran?tagihan=${bill.id}`}
                className="btn btn-success"
              >
                <i className="bi bi-wallet2 me-2"></i>
                Bayar Tagihan
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
