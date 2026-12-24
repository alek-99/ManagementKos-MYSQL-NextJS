
import Link from "next/link";
import { notFound } from "next/navigation";

import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";
import { updatePengguna } from "@/app/actions/admin/pengguna";

export const metadata = {
  title: "Edit Akun Pengguna | Management Kos",
};

export default async function EditPenggunaPage({
  params,
  searchParams,
}) {
  await requireRole("admin");

  const { id } = await params;
  const query = await searchParams;

  const [rows] = await pool.execute(
    `SELECT id, nama, email, status, created_at
     FROM users
     WHERE id = ? AND role = 'user'
     LIMIT 1`,
    [id]
  );

  if (!rows.length) notFound();

  const user = rows[0];

  return (
    <div className="container-fluid">

      <div className="mb-4">
        <Link
          href="/admin/pengguna"
          className="text-decoration-none"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Akun Pengguna
        </Link>

        <h3 className="fw-bold mt-3 mb-1">
          Edit Akun Pengguna
        </h3>

        <p className="text-muted mb-0">
          Perbarui informasi akun pengguna.
        </p>
      </div>

      {query?.error && (
        <div className="alert alert-danger">
          {query.error === "duplicate"
            ? "Email sudah digunakan oleh akun lain."
            : "Data yang dimasukkan tidak valid."}
        </div>
      )}

      <div className="row">
        <div className="col-lg-8">

          <div className="card">
            <div className="card-header">
              <h5 className="card-title fw-semibold mb-0">
                Informasi Akun
              </h5>
            </div>

            <form action={updatePengguna}>
              <input
                type="hidden"
                name="id"
                value={user.id}
              />

              <div className="card-body">

                <div className="mb-3">
                  <label className="form-label">
                    Nama Lengkap
                  </label>

                  <input
                    type="text"
                    name="nama"
                    className="form-control"
                    defaultValue={user.nama}
                    minLength={3}
                    maxLength={120}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    defaultValue={user.email}
                    maxLength={150}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Password Baru
                  </label>

                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Kosongkan jika tidak ingin mengganti password"
                    minLength={8}
                    maxLength={72}
                    autoComplete="new-password"
                  />

                  <small className="text-muted">
                    Minimal 8 karakter jika ingin mengganti password.
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Role
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value="User / Penghuni"
                    disabled
                  />

                  <small className="text-muted">
                    Role akun tidak dapat diubah melalui modul ini.
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Status Akun
                  </label>

                  <select
                    name="status"
                    className="form-select"
                    defaultValue={user.status}
                  >
                    <option value="aktif">Aktif</option>
                    <option value="nonaktif">Nonaktif</option>
                  </select>
                </div>

                <div className="alert alert-info mb-0">
                  <i className="bi bi-info-circle me-2"></i>
                  Jika password dikosongkan, password lama tetap digunakan.
                </div>

              </div>

              <div className="card-footer d-flex justify-content-end gap-2">
                <Link
                  href="/admin/pengguna"
                  className="btn btn-light border"
                >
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

        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">

              <div
                className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center fw-bold mx-auto mb-3"
                style={{
                  width: 75,
                  height: 75,
                  fontSize: 28,
                }}
              >
                {user.nama.charAt(0).toUpperCase()}
              </div>

              <h5 className="text-center fw-bold">
                {user.nama}
              </h5>

              <p className="text-muted text-center small">
                {user.email}
              </p>

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">ID Pengguna</span>
                <strong>#{user.id}</strong>
              </div>

              <div className="d-flex justify-content-between">
                <span className="text-muted">Status</span>
                <span
                  className={`badge text-bg-${
                    user.status === "aktif"
                      ? "success"
                      : "secondary"
                  }`}
                >
                  {user.status}
                </span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
