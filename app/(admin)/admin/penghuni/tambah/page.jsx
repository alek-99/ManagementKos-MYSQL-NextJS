
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import pool from "@/lib/db";
import { tambahPenghuni } from "@/app/actions/admin/penghuni";

export const metadata = {
  title: "Tambah Penghuni | Management Kos",
};

export default async function TambahPenghuniPage({ searchParams }) {
  await requireRole("admin");

  const params = await searchParams;

  const [users] = await pool.execute(
    `SELECT u.id, u.nama, u.email
     FROM users u
     WHERE u.role = 'user'
       AND u.status = 'aktif'
       AND NOT EXISTS (
         SELECT 1 FROM penghuni p
         WHERE p.user_id = u.id AND p.status = 'aktif'
       )
     ORDER BY u.nama ASC`
  );

  const [kamar] = await pool.execute(
    `SELECT id, nomor_kamar, nama_kamar, harga_bulanan
     FROM kamar
     WHERE status = 'tersedia'
     ORDER BY nomor_kamar ASC`
  );

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <Link href="/admin/penghuni" className="text-decoration-none">
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Data Penghuni
        </Link>

        <h3 className="fw-bold mt-3">Tambah Penghuni</h3>
        <p className="text-muted">
          Daftarkan akun user sebagai penghuni kos.
        </p>
      </div>

      {params?.error && (
        <div className="alert alert-danger">
          {params.error === "registered"
            ? "Akun ini sudah terdaftar sebagai penghuni aktif."
            : params.error === "kamar"
              ? "Kamar tidak tersedia atau sudah ditempati."
              : params.error === "user"
                ? "Akun tidak ditemukan atau tidak aktif."
                : "Data yang dimasukkan tidak valid."}
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Informasi Penghuni</h5>
        </div>

        <form action={tambahPenghuni}>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  Pilih Akun User <span className="text-danger">*</span>
                </label>

                <select
                  name="user_id"
                  className="form-select"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    -- Pilih Akun --
                  </option>

                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.nama} - {user.email}
                    </option>
                  ))}
                </select>

                {users.length === 0 && (
                  <small className="text-danger">
                    Tidak ada akun user yang tersedia. Tambahkan akun user terlebih dahulu.
                  </small>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Pilih Kamar <span className="text-danger">*</span>
                </label>

                <select
                  name="kamar_id"
                  className="form-select"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    -- Pilih Kamar --
                  </option>

                  {kamar.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nomor_kamar} - {item.nama_kamar || "Kamar"} (
                      {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        maximumFractionDigits: 0,
                      }).format(Number(item.harga_bulanan))}
                      /bulan)
                    </option>
                  ))}
                </select>

                {kamar.length === 0 && (
                  <small className="text-danger">
                    Tidak ada kamar tersedia.
                  </small>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label">Nomor HP</label>
                <input
                  type="tel"
                  name="no_hp"
                  className="form-control"
                  placeholder="08xxxxxxxxxx"
                  maxLength={20}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Tanggal Masuk <span className="text-danger">*</span>
                </label>
                <input
                  type="date"
                  name="tanggal_masuk"
                  className="form-control"
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label">Alamat</label>
                <textarea
                  name="alamat"
                  className="form-control"
                  rows="4"
                  placeholder="Masukkan alamat lengkap penghuni..."
                />
              </div>
            </div>
          </div>

          <div className="card-footer d-flex justify-content-end gap-2">
            <Link href="/admin/penghuni" className="btn btn-light border">
              Batal
            </Link>

            <button
              type="submit"
              className="btn btn-success"
              disabled={!users.length || !kamar.length}
            >
              <i className="bi bi-person-plus me-2"></i>
              Simpan Penghuni
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
