import LogoutButton from "@/components/auth/Logout";

export default function UserNavbar({ user }) {
  return (
    <nav className="navbar bg-white border-bottom px-4 py-3">
      <div>
        <span className="fw-semibold">
          Penghuni Dashboard
        </span>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold small">
            {user.nama}
          </div>

          <small className="text-secondary">
            Penghuni Kos
          </small>
        </div>

        <LogoutButton />
      </div>
    </nav>
  );
}