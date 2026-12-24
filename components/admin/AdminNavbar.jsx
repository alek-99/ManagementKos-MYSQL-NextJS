import LogoutButton from "@/components/auth/Logout";

export default function AdminNavbar({ admin }) {
  return (
    <nav className="navbar bg-white border-bottom px-4 py-3">
      <div>
        <span className="fw-semibold">
          Administrator Dashboard
        </span>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold small">
            {admin.nama}
          </div>

          <small className="text-secondary">
            Administrator
          </small>
        </div>

        <LogoutButton />
      </div>
    </nav>
  );
}