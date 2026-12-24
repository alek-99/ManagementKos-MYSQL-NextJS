
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";
import { updatePenghuni } from "@/app/actions/admin/penghuni";

export default async function EditPenghuniPage({ params, searchParams }) {
  await requireRole("admin");

  const { id } = await params;
  const query = await searchParams;

  const [rows] = await pool.execute(
    `SELECT * FROM penghuni WHERE id = ? LIMIT 1`,
    [id]
  );

  if (!rows.length) notFound();

  const penghuni = rows[0];

  const [users] = await pool.execute(
    `SELECT u.id, u.nama, u.email
     FROM users u
     WHERE u.role = 'user'
       AND (
         u.status = 'aktif'
         OR u.id = ?
       )
       AND (
         u.id = ?
         OR NOT EXISTS (
           SELECT 1 FROM penghuni p
           WHERE p.user_id = u.id
             AND p.status = 'aktif'
         )
       )
     ORDER BY u.nama ASC`,
    [penghuni.user_id, penghuni.user_id]
  );

  const [kamar] = await pool.execute(
    `SELECT id, nomor_kamar, nama_kamar, harga_bulanan, status
     FROM kamar
     WHERE status = 'tersedia'
        OR id = ?
     ORDER BY nomor_kamar ASC`,
    [penghuni.kamar_id]
  );

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <Link href="/admin/penghuni" className="text-decoration-none">
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Data Penghuni
        </Link>

        <h3 className="fw-bold mt-3">Edit Penghuni</h3>
        <p className="text-muted">
          Perbarui informasi penghuni kos.
        </p>
      </div>

      {query?.error && (
        <div className="alert alert-danger">
          {query.error === "registered"
            ? "Akun tersebut sudah memiliki penghuni aktif."
            : query.error === "kamar"
              ? "Kamar tidak tersedia atau sedang dalam perbaikan."
              : query.error === "user"
                ? "Akun user tidak aktif atau tidak ditemukan."
                : "Data tidak dapat diproses."}
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Informasi Penghuni</h5>
        </div>

        <form action={updatePenghuni}>
          <input type="hidden" name="id" value={penghuni.id} />

          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Akun User</label>
                <select
                  name="user_id"
                  className="form-select"
                  defaultValue={String(penghuni.user_id)}
                  required
                >
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.nama} - {user.email}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Kamar</label>
                <select
                  name="kamar_id"
                  className="form-select"
                  defaultValue={String(penghuni.kamar_id)}
                  required
                >
                  {kamar.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nomor_kamar} - {item.nama_kamar || "Kamar"}
                      {item.status === "terisi" ? " (Kamar Saat Ini)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Nomor HP</label>
                <input
                  type="tel"
                  name="no_hp"
                  className="form-control"
                  defaultValue={penghuni.no_hp || ""}
                  maxLength={20}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Tanggal Masuk</label>
                <input
                  type="date"
                  name="tanggal_masuk"
                  className="form-control"
                  defaultValue={new Date(penghuni.tanggal_masuk)
                    .toISOString()
                    .slice(0, 10)}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Status Penghuni</label>
                <select
                  name="status"
                  className="form-select"
                  defaultValue={penghuni.status}
                  required
                >
                  <option value="aktif">Aktif</option>
                  <option value="keluar">Keluar</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Tanggal Keluar</label>
                <input
                  type="date"
                  name="tanggal_keluar"
                  className="form-control"
                  defaultValue={
                    penghuni.tanggal_keluar
                      ? new Date(penghuni.tanggal_keluar)
                          .toISOString()
                          .slice(0, 10)
                      : ""
                  }
                />
                <small className="text-muted">
                  Wajib diisi apabila status penghuni adalah keluar.
                </small>
              </div>

              <div className="col-12">
                <label className="form-label">Alamat</label>
                <textarea
                  name="alamat"
                  className="form-control"
                  rows="4"
                  defaultValue={penghuni.alamat || ""}
                />
              </div>
            </div>
          </div>

          <div className="card-footer d-flex justify-content-end gap-2">
            <Link href="/admin/penghuni" className="btn btn-light border">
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
