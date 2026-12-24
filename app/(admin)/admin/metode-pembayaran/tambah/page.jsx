import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { tambahMetodePembayaran } from "@/app/actions/admin/metode-pembayaran";

export default async function TambahMetodePage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;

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

        <h3 className="fw-bold mt-3 mb-1">
          Tambah Metode Pembayaran
        </h3>
        <p className="text-muted">
          Tambahkan rekening bank atau metode pembayaran QRIS.
        </p>
      </div>

      {params?.error && (
        <div className="alert alert-danger">{params.error}</div>
      )}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <form
            action={tambahMetodePembayaran}
            encType="multipart/form-data"
          >
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Jenis Metode
                </label>

                <select
                  name="nama_metode"
                  className="form-select"
                  required
                  defaultValue="transfer"
                >
                  <option value="transfer">Transfer Bank</option>
                  <option value="qris">QRIS</option>
                </select>

                <div className="form-text">
                  Pilih jenis metode pembayaran yang ingin ditambahkan.
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Status
                </label>

                <select
                  name="status"
                  className="form-select"
                  defaultValue="aktif"
                >
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>

              <div className="col-12">
                <hr />
                <h6 className="fw-bold">Informasi Rekening Bank</h6>
              </div>

              <div className="col-md-4">
                <label className="form-label">Nama Bank</label>
                <input
                  type="text"
                  name="nama_bank"
                  className="form-control"
                  placeholder="Contoh: BCA"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Nomor Rekening</label>
                <input
                  type="text"
                  name="nomor_rekening"
                  className="form-control"
                  placeholder="Nomor rekening"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Atas Nama</label>
                <input
                  type="text"
                  name="atas_nama"
                  className="form-control"
                  placeholder="Nama pemilik rekening"
                />
              </div>

              <div className="col-12">
                <hr />
                <h6 className="fw-bold">Informasi QRIS</h6>
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Upload Gambar QRIS
                </label>

                <input
                  type="file"
                  name="gambar_qris"
                  className="form-control"
                  accept="image/png,image/jpeg,image/webp"
                />

                <div className="form-text">
                  Format JPG, PNG, WEBP. Maksimal 2 MB.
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
                  placeholder="Tuliskan instruksi pembayaran untuk penghuni..."
                ></textarea>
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

              <button className="btn btn-success" type="submit">
                <i className="bi bi-save me-2"></i>
                Simpan Metode
              </button>
            </div>

          </form>

        </div>
      </div>

    </div>
  );
}