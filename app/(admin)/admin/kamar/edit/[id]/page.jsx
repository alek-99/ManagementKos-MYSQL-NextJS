
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";
import { updateKamar } from "@/app/actions/admin/kamar";

export default async function EditKamarPage({ params, searchParams }) {
  await requireRole("admin");

  const { id } = await params;
  const query = await searchParams;

  const [rows] = await pool.execute(
    "SELECT * FROM kamar WHERE id = ? LIMIT 1",
    [id]
  );

  if (!rows.length) notFound();

  const kamar = rows[0];

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <Link href="/admin/kamar" className="text-decoration-none">
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Data Kamar
        </Link>
        <h3 className="fw-bold mt-3">Edit Kamar</h3>
      </div>

      {query?.error && (
        <div className="alert alert-danger">
          Nomor kamar sudah digunakan.
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Perbarui Informasi Kamar</h5>
        </div>

        <form action={updateKamar}>
          <input type="hidden" name="id" value={kamar.id} />

          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Nomor Kamar</label>
                <input
                  name="nomor_kamar"
                  className="form-control"
                  defaultValue={kamar.nomor_kamar}
                  maxLength={30}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Nama Kamar</label>
                <input
                  name="nama_kamar"
                  className="form-control"
                  defaultValue={kamar.nama_kamar || ""}
                  maxLength={100}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Harga Bulanan</label>
                <input
                  type="number"
                  name="harga_bulanan"
                  className="form-control"
                  defaultValue={kamar.harga_bulanan}
                  min="1"
                  step="0.01"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-select"
                  defaultValue={kamar.status}
                >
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
                  defaultValue={kamar.fasilitas || ""}
                />
              </div>
            </div>
          </div>

          <div className="card-footer d-flex justify-content-end gap-2">
            <Link href="/admin/kamar" className="btn btn-light border">
              Batal
            </Link>
            <button className="btn btn-primary">
              <i className="bi bi-save me-2"></i>
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
