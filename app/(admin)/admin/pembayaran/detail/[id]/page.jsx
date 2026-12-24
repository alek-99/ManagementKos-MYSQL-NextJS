import Link from "next/link";
import { notFound } from "next/navigation";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";

import {
  setujuiPembayaran,
  tolakPembayaran,
} from "@/app/actions/admin/pembayaran";

export default async function DetailPembayaranPage({
  params,
  searchParams,
}) {
  await requireRole("admin");

  const { id } = await params;
  const query = await searchParams;

  const [rows] = await pool.execute(
    `SELECT
      p.*,

      t.kode_tagihan,
      t.bulan,
      t.tahun,
      t.jumlah_tagihan,
      t.tanggal_tagihan,
      t.jatuh_tempo,
      t.status AS status_tagihan,

      u.nama AS nama_penghuni,
      u.email,

      ph.no_hp,
      ph.alamat,
      ph.tanggal_masuk,

      k.nomor_kamar,

      m.nama_metode,
      m.nama_bank,
      m.nomor_rekening,
      m.atas_nama,

      v.nama AS nama_verifikator

    FROM pembayaran p

    INNER JOIN tagihan t ON t.id = p.tagihan_id
    INNER JOIN penghuni ph ON ph.id = t.penghuni_id
    INNER JOIN users u ON u.id = ph.user_id
    INNER JOIN kamar k ON k.id = ph.kamar_id
    INNER JOIN metode_pembayaran m ON m.id = p.metode_id

    LEFT JOIN users v ON v.id = p.diverifikasi_oleh

    WHERE p.id = ?
    LIMIT 1`,
    [id]
  );

  if (!rows.length) notFound();

  const p = rows[0];

  const rupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(value || 0));

  const formatTanggal = (value) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Jakarta",
    }).format(new Date(value));
  };

  const bulan = [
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

  return (
    <div className="container-fluid py-3">

      <div className="mb-4">
        <Link
          href="/admin/pembayaran"
          className="text-decoration-none text-muted"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Pembayaran
        </Link>

        <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
          <div>
            <h3 className="fw-bold mb-1">Detail Pembayaran</h3>
            <p className="text-muted mb-0">
              Transaksi #{p.id} · {p.kode_tagihan}
            </p>
          </div>

          <span
            className={`badge fs-6 ${
              p.status === "menunggu"
                ? "text-bg-warning"
                : p.status === "disetujui"
                  ? "text-bg-success"
                  : "text-bg-danger"
            }`}
          >
            {p.status.toUpperCase()}
          </span>
        </div>
      </div>

      {query?.success && (
        <div className="alert alert-success alert-dismissible fade show">
          {query.success}
          <button className="btn-close" data-bs-dismiss="alert"></button>
        </div>
      )}

      {query?.error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {query.error}
          <button className="btn-close" data-bs-dismiss="alert"></button>
        </div>
      )}

      <div className="row g-4">

        <div className="col-lg-8">

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-receipt me-2 text-success"></i>
                Informasi Pembayaran
              </h5>
            </div>

            <div className="card-body">

              <div className="row g-3">

                {[
                  ["Kode Tagihan", p.kode_tagihan],
                  ["Periode Tagihan", `${bulan[p.bulan]} ${p.tahun}`],
                  ["Tanggal Pembayaran", formatTanggal(p.tanggal_bayar)],
                  ["Tanggal Tagihan", formatTanggal(p.tanggal_tagihan)],
                  ["Jatuh Tempo", formatTanggal(p.jatuh_tempo)],
                  ["Metode", p.nama_metode.toUpperCase()],
                  ["Nama Bank", p.nama_bank || "-"],
                  ["Nominal Tagihan", rupiah(p.jumlah_tagihan)],
                  ["Nominal Dibayar", rupiah(p.jumlah_bayar)],
                ].map(([label, value]) => (
                  <div className="col-md-6" key={label}>
                    <div className="text-muted small mb-1">{label}</div>
                    <div className="fw-semibold">{value}</div>
                  </div>
                ))}

              </div>

              <hr />

              <div className="text-muted small mb-2">
                Status Tagihan
              </div>

              <span
                className={`badge ${
                  p.status_tagihan === "lunas"
                    ? "text-bg-success"
                    : "text-bg-warning"
                }`}
              >
                {p.status_tagihan}
              </span>

              {p.catatan && (
                <div className="alert alert-light border mt-3 mb-0">
                  <div className="fw-semibold mb-1">Catatan Penghuni</div>
                  {p.catatan}
                </div>
              )}

            </div>
          </div>

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-image me-2 text-success"></i>
                Bukti Pembayaran
              </h5>
            </div>

            <div className="card-body text-center">

              {p.bukti_transfer ? (
                <div>
                  <a
                    href={p.bukti_transfer}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={p.bukti_transfer}
                      alt="Bukti pembayaran"
                      className="img-fluid rounded border"
                      style={{ maxHeight: 500 }}
                    />
                  </a>

                  <div className="mt-3">
                    <a
                      href={p.bukti_transfer}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-primary btn-sm"
                    >
                      <i className="bi bi-box-arrow-up-right me-2"></i>
                      Buka Gambar
                    </a>
                  </div>
                </div>
              ) : (
                <div className="py-4">
                  <i className="bi bi-image-alt fs-1 text-muted"></i>
                  <p className="text-muted mt-2 mb-0">
                    Tidak ada bukti pembayaran yang diunggah.
                  </p>
                </div>
              )}

            </div>
          </div>

          {p.status !== "menunggu" && (
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">Informasi Verifikasi</h5>
              </div>

              <div className="card-body">
                <p className="mb-2">
                  <strong>Verifikator:</strong>{" "}
                  {p.nama_verifikator || "-"}
                </p>

                <p className="mb-2">
                  <strong>Tanggal:</strong>{" "}
                  {formatTanggal(p.tanggal_verifikasi)}
                </p>

                <p className="mb-0">
                  <strong>Catatan Admin:</strong>{" "}
                  {p.catatan_admin || "-"}
                </p>
              </div>
            </div>
          )}

        </div>

        <div className="col-lg-4">

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-person me-2 text-success"></i>
                Informasi Penghuni
              </h5>
            </div>

            <div className="card-body">

              <h5 className="fw-bold">{p.nama_penghuni}</h5>
              <p className="text-muted small">{p.email}</p>

              <hr />

              <div className="mb-3">
                <div className="small text-muted">Nomor HP</div>
                <div className="fw-semibold">{p.no_hp || "-"}</div>
              </div>

              <div className="mb-3">
                <div className="small text-muted">Nomor Kamar</div>
                <div className="fw-semibold">{p.nomor_kamar}</div>
              </div>

              <div>
                <div className="small text-muted">Alamat</div>
                <div className="fw-semibold">{p.alamat || "-"}</div>
              </div>

            </div>
          </div>

          {p.status === "menunggu" && (
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">Verifikasi Pembayaran</h5>
              </div>

              <div className="card-body">

                <div className="alert alert-warning small">
                  Pastikan bukti pembayaran dan nominal sudah sesuai
                  sebelum melakukan verifikasi.
                </div>

                <form action={setujuiPembayaran}>
                  <input type="hidden" name="id" value={p.id} />

                  <button
                    type="submit"
                    className="btn btn-success w-100 mb-3"
                  >
                    <i className="bi bi-check-circle me-2"></i>
                    Setujui Pembayaran
                  </button>
                </form>

                <hr />

                <form action={tolakPembayaran}>
                  <input type="hidden" name="id" value={p.id} />

                  <label className="form-label fw-semibold">
                    Alasan Penolakan
                  </label>

                  <textarea
                    name="catatan_admin"
                    className="form-control mb-3"
                    rows="3"
                    required
                    minLength={5}
                    maxLength={1000}
                    placeholder="Tuliskan alasan penolakan..."
                  />

                  <button
                    type="submit"
                    className="btn btn-outline-danger w-100"
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Tolak Pembayaran
                  </button>
                </form>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}