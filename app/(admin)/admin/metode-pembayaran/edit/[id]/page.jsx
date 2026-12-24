import Link from "next/link";
import { notFound } from "next/navigation";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { updateMetodePembayaran } from "@/app/actions/admin/metode-pembayaran";

export default async function EditMetodePage({ params, searchParams }) {
  await requireRole("admin");

  const { id } = await params;
  const query = await searchParams;

  const [rows] = await pool.execute(
    "SELECT * FROM metode_pembayaran WHERE id = ?",
    [id]
  );

  if (!rows.length) notFound();

  const metode = rows[0];

  return (
    <div className="container-fluid py-3">

      <div className="mb-4">
        <Link
          href="/admin/metode-pembayaran"
          className="text-decoration-none text-muted"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Kembali
        </Link>

        <h3 className="fw-bold mt-3">Edit Metode Pembayaran</h3>
        <p className="text-muted">
          Perbarui informasi metode pembayaran.
        </p>
      </div>

      {query?.error && (
        <div className="alert alert-danger">{query.error}</div>
      )}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <form action={updateMetodePembayaran}>
            <input type="hidden" name="id" value={metode.id} />

            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Jenis Metode
                </label>

                <select
                  name="nama_metode"
                  className="form-select"
                  defaultValue={metode.nama_metode}
                  required
                >
                  <option value="transfer">Transfer Bank</option>
                  <option value="qris">QRIS</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Status
                </label>

                <select
                  name="status"
                  className="form-select"
                  defaultValue={metode.status}
                >
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Nama Bank</label>
                <input
                  type="text"
                  name="nama_bank"
                  className="form-control"
                  defaultValue={metode.nama_bank || ""}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Nomor Rekening</label>
                <input
                  type="text"
                  name="nomor_rekening"
                  className="form-control"
                  defaultValue={metode.nomor_rekening || ""}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Atas Nama</label>
                <input
                  type="text"
                  name="atas_nama"
                  className="form-control"
                  defaultValue={metode.atas_nama || ""}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Gambar QRIS</label>

                {metode.gambar_qris && (
                  <div className="mb-3">
                    <img
                      src={metode.gambar_qris}
                      alt="QRIS"
                      className="img-thumbnail"
                      style={{ maxWidth: 180 }}
                    />
                  </div>
                )}

                <input
                  type="file"
                  name="gambar_qris"
                  className="form-control"
                  accept="image/png,image/jpeg,image/webp"
                />

                <div className="form-text">
                  Kosongkan jika tidak ingin mengganti gambar QRIS.
                </div>
              </div>

              <div className="col-12">
                <label className="form-label">
                  Instruksi Pembayaran
                </label>

                <textarea
                  name="instruksi"
                  className="form-control"
                  rows="4"
                  defaultValue={metode.instruksi || ""}
                />
              </div>

            </div>

            <hr />

            <div className="d-flex justify-content-end gap-2">
              <Link
                href="/admin/metode-pembayaran"
                className="btn btn-light border"
              >
                Batal
              </Link>

              <button type="submit" className="btn btn-success">
                <i className="bi bi-save me-2"></i>
                Simpan Perubahan
              </button>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}