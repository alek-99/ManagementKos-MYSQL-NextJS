
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { tambahPengguna } from "@/app/actions/admin/pengguna";

export const metadata = {
  title: "Tambah Pengguna | Management Kos",
};

export default async function TambahPenggunaPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;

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
          Tambah Akun Pengguna
        </h3>

        <p className="text-muted mb-0">
          Buat akun baru untuk calon penghuni kost.
        </p>
      </div>

      {params?.error && (
        <div className="alert alert-danger">
          <i className="bi bi-exclamation-circle me-2"></i>

          {params.error === "duplicate"
            ? "Email sudah terdaftar. Gunakan email lainnya."
            : "Data tidak valid. Pastikan semua kolom diisi dengan benar dan password minimal 8 karakter."}
        </div>
      )}

      <div className="row">
        <div className="col-lg-8">

          <div className="card">
            <div className="card-header">
              <h5 className="card-title fw-semibold mb-0">
                <i className="bi bi-person-plus me-2"></i>
                Informasi Akun
              </h5>
            </div>

            <form action={tambahPengguna}>

              <div className="card-body">
                <div className="row g-3">

                  <div className="col-12">
                    <label className="form-label">
                      Nama Lengkap <span className="text-danger">*</span>
                    </label>

                    <input
                      type="text"
                      name="nama"
                      className="form-control"
                      placeholder="Masukkan nama lengkap"
                      minLength={3}
                      maxLength={120}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Email <span className="text-danger">*</span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="contoh@email.com"
                      maxLength={150}
                      required
                    />

                    <small className="text-muted">
                      Email digunakan untuk login ke aplikasi.
                    </small>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">
                      Password <span className="text-danger">*</span>
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Minimal 8 karakter"
                      minLength={8}
                      maxLength={72}
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">
                      Status Akun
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
                    <div className="alert alert-info mb-0">
                      <div className="d-flex gap-2">
                        <i className="bi bi-info-circle fs-5"></i>
                        <div>
                          <strong>Informasi akun</strong>
                          <p className="mb-1 small">
                            Akun ini otomatis memiliki role
                            <strong> User/Penghuni</strong>.
                          </p>
                          <p className="mb-0 small">
                            Password disimpan menggunakan bcrypt,
                            bukan dalam bentuk teks biasa.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              <div className="card-footer d-flex justify-content-end gap-2">
                <Link
                  href="/admin/pengguna"
                  className="btn btn-light border"
                >
                  Batal
                </Link>

                <button
                  type="submit"
                  className="btn btn-success"
                >
                  <i className="bi bi-save me-2"></i>
                  Simpan Akun
                </button>
              </div>

            </form>
          </div>

        </div>

        <div className="col-lg-4">
          <div className="card card-outline card-success">
            <div className="card-body">
              <h5 className="fw-bold">
                <i className="bi bi-shield-check text-success me-2"></i>
                Keamanan Akun
              </h5>

              <p className="text-muted small">
                Setiap akun pengguna dilindungi dengan mekanisme berikut:
              </p>

              <ul className="small ps-3 mb-0">
                <li className="mb-2">
                  Password di-hash menggunakan bcrypt.
                </li>
                <li className="mb-2">
                  Email tidak boleh duplikat.
                </li>
                <li className="mb-2">
                  Role otomatis user.
                </li>
                <li className="mb-2">
                  Status akun mengontrol akses login.
                </li>
                <li>
                  Hanya administrator yang dapat mengelola akun.
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
