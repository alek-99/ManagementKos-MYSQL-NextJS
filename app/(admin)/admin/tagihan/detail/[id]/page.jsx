import Link from "next/link";
import { notFound } from "next/navigation";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import StatusTagihan from "../StatusTagihan";
const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const tanggal = (value) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));

const bulan = [
  "Januari", "Februari", "Maret", "April",
  "Mei", "Juni", "Juli", "Agustus",
  "September", "Oktober", "November", "Desember",
];

export default async function DetailTagihanPage({ params }) {
  await requireRole("admin");

  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const [rows] = await pool.execute(
    `SELECT
       t.*,
       u.nama AS nama_penghuni,
       u.email,
       p.no_hp,
       p.alamat,
       p.tanggal_masuk,
       p.status AS status_penghuni,
       k.nomor_kamar,
       k.nama_kamar,
       k.harga_bulanan
     FROM tagihan t
     JOIN penghuni p ON p.id = t.penghuni_id
     JOIN users u ON u.id = p.user_id
     JOIN kamar k ON k.id = p.kamar_id
     WHERE t.id = ?
     LIMIT 1`,
    [Number(id)]
  );

  if (!rows.length) notFound();

  const item = rows[0];

  const [payments] = await pool.execute(
    `SELECT
       pb.id,
       pb.jumlah_bayar,
       pb.tanggal_bayar,
       pb.status,
       pb.catatan,
       mp.nama_metode,
       mp.nama_bank
     FROM pembayaran pb
     JOIN metode_pembayaran mp ON mp.id = pb.metode_id
     WHERE pb.tagihan_id = ?
     ORDER BY pb.created_at DESC`,
    [Number(id)]
  );

  const status = item.status === "belum_bayar" &&
    String(item.jatuh_tempo).slice(0, 10) <
    new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" })
      ? "terlambat"
      : item.status;

  const statusLabel = {
    belum_bayar: ["Belum Bayar", "warning"],
    menunggu_verifikasi: ["Menunggu Verifikasi", "info"],
    lunas: ["Lunas", "success"],
    terlambat: ["Terlambat", "danger"],
  };

  const [label, color] = statusLabel[status];

  return (
    <div className="container-fluid py-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link
            href="/admin/tagihan"
            className="text-decoration-none text-secondary small"
          >
            <i className="bi bi-arrow-left me-2"></i>
            Kembali ke Tagihan
          </Link>

          <h3 className="fw-bold mt-2 mb-1">Detail Tagihan</h3>
          <p className="text-secondary mb-0">{item.kode_tagihan}</p>
        </div>

        {["belum_bayar", "terlambat"].includes(status) && (
          <Link
            href={`/admin/tagihan/edit/${item.id}`}
            className="btn btn-warning"
          >
            <i className="bi bi-pencil me-2"></i>
            Edit Tagihan
          </Link>
        )}
      </div>

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm mb-3">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">Informasi Tagihan</h5>
            </div>

            <div className="card-body p-4">
              <div className="text-secondary small mb-2">
                Total Tagihan
              </div>
              <h2 className="fw-bold text-primary mb-3">
                {rupiah(item.jumlah_tagihan)}
              </h2>

              <span className={`badge text-bg-${color}`}>
                {label}
              </span>

              <hr />

              <div className="row g-4">
                <Info label="Kode Tagihan" value={item.kode_tagihan} />
                <Info
                  label="Periode"
                  value={`${bulan[item.bulan - 1]} ${item.tahun}`}
                />
                <Info
                  label="Tanggal Tagihan"
                  value={tanggal(item.tanggal_tagihan)}
                />
                <Info
                  label="Jatuh Tempo"
                  value={tanggal(item.jatuh_tempo)}
                />
                <Info
                  label="Nominal"
                  value={rupiah(item.jumlah_tagihan)}
                />
                <Info
                  label="Keterangan"
                  value={item.keterangan || "-"}
                />
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">
                Riwayat Pembayaran
              </h5>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Tanggal</th>
                    <th>Metode</th>
                    <th>Jumlah</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-4 text-secondary">
                        Belum ada riwayat pembayaran.
                      </td>
                    </tr>
                  ) : (
                    payments.map((payment) => (
                      <tr key={payment.id}>
                        <td>
                          {new Date(payment.tanggal_bayar).toLocaleString(
                            "id-ID",
                            { timeZone: "Asia/Jakarta" }
                          )}
                        </td>
                        <td>
                          {payment.nama_metode.toUpperCase()}
                          {payment.nama_bank && (
                            <small className="d-block text-secondary">
                              {payment.nama_bank}
                            </small>
                          )}
                        </td>
                        <td className="fw-semibold">
                          {rupiah(payment.jumlah_bayar)}
                        </td>
                        <td>
                          <span
                            className={`badge text-bg-${
                              payment.status === "disetujui"
                                ? "success"
                                : payment.status === "ditolak"
                                  ? "danger"
                                  : "warning"
                            }`}
                          >
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">Informasi Penghuni</h5>
            </div>

            <div className="card-body">
              <div className="mb-3">
                <div className="text-secondary small">Nama Penghuni</div>
                <div className="fw-bold">{item.nama_penghuni}</div>
              </div>

              <div className="mb-3">
                <div className="text-secondary small">Email</div>
                <div>{item.email}</div>
              </div>

              <div className="mb-3">
                <div className="text-secondary small">Nomor HP</div>
                <div>{item.no_hp || "-"}</div>
              </div>

              <div className="mb-3">
                <div className="text-secondary small">Alamat</div>
                <div>{item.alamat || "-"}</div>
              </div>

              <hr />

              <div className="mb-3">
                <div className="text-secondary small">Nomor Kamar</div>
                <h5 className="fw-bold mb-0">{item.nomor_kamar}</h5>
                <small className="text-secondary">
                  {item.nama_kamar || "-"}
                </small>
              </div>

              <div className="mb-3">
                <div className="text-secondary small">Harga Kamar</div>
                <div className="fw-semibold">
                  {rupiah(item.harga_bulanan)}
                </div>
              </div>

              <div>
                <div className="text-secondary small">Tanggal Masuk</div>
                <div>{tanggal(item.tanggal_masuk)}</div>
              </div>
            </div>
          </div>
        </div>
        <StatusTagihan id={item.id} status={status} />
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="col-md-6">
      <div className="text-secondary small mb-1">{label}</div>
      <div className="fw-semibold">{String(value)}</div>
    </div>
  );
}