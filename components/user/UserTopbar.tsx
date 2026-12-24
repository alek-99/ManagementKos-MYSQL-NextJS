
import Link from "next/link";
import { logoutUserAction } from "@/app/actions/user/auth";
export default function UserTopbar({ session }) {
  return (
    <header className="bg-white border-bottom px-3 px-lg-4 py-3">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h6 className="fw-bold mb-1 text-dark">
            Portal Penghuni
          </h6>
          <small className="text-muted">
            Selamat datang, {session.nama}
          </small>
        </div>

        <div className="d-flex align-items-center gap-3">
          <Link
            href="/user/notifikasi"
            className="btn btn-light position-relative rounded-circle"
            style={{ width: 40, height: 40 }}
            aria-label="Notifikasi"
          >
            <i className="bi bi-bell"></i>
          </Link>

          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center"
              style={{ width: 38, height: 38 }}
            >
              <i className="bi bi-person-fill"></i>
            </div>

            <div className="d-none d-md-block">
              <div className="fw-semibold small text-dark">
                {session.nama}
              </div>
              <small className="text-muted">
                Penghuni
              </small>
            </div>
          </div>

         <form action={logoutUserAction}>
  <button type="submit" className="btn btn-outline-danger btn-sm">
    <i className="bi bi-box-arrow-right"></i>
    <span className="d-none d-md-inline ms-1">Keluar</span>
  </button>
</form>
        </div>
      </div>
    </header>
  );
}
