
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { tambahKamar } from "@/app/actions/admin/kamar";

export const metadata = {
  title: "Tambah Kamar | Management Kos",
};

export default async function TambahKamarPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <Link href="/admin/kamar" className="text-decoration-none">
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Data Kamar
        </Link>
        <h3 className="fw-bold mt-3">Tambah Kamar</h3>
        <p className="text-muted">
          Masukkan informasi kamar baru.
        </p>
      </div>

      {params?.error && (
        <div className="alert alert-danger">
          {params.error === "duplicate"
            ? "Nomor kamar sudah digunakan."
            : "Periksa kembali data yang dimasukkan."}
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Informasi Kamar</h5>
        </div>

        <form action={tambahKamar}>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  Nomor Kamar <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  name="nomor_kamar"
                  className="form-control"
                  placeholder="Contoh: A01"
                  maxLength={30}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Nama Kamar</label>
                <input
                  type="text"
                  name="nama_kamar"
                  className="form-control"
                  placeholder="Contoh: Kamar Deluxe"
                  maxLength={100}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Harga Bulanan <span className="text-danger">*</span>
                </label>
                <input
                  type="number"
                  name="harga_bulanan"
                  className="form-control"
                  placeholder="Contoh: 750000"
                  min="1"
                  step="0.01"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Status Kamar</label>
                <select name="status" className="form-select" defaultValue="tersedia">
                  <option value="tersedia">Tersedia</option>
                  <option value="terisi">Terisi</option>
                  <option value="perbaikan">Perbaikan</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label">Fasilitas</label>
                <textarea
                  name="fasilitas"
                  className="form-control"
                  rows="4"
                  placeholder="AC, WiFi, kamar mandi dalam, lemari..."
                />
              </div>
            </div>
          </div>

          <div className="card-footer d-flex justify-content-end gap-2">
            <Link href="/admin/kamar" className="btn btn-light border">
              Batal
            </Link>
            <button type="submit" className="btn btn-success">
              <i className="bi bi-save me-2"></i>
              Simpan Kamar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
