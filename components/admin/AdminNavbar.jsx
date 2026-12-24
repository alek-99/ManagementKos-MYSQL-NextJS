
import LogoutButton from "@/components/auth/Logout";
import NotifikasiAdminButton from "@/components/admin/NotifikasiAdminButton";

export default function AdminNavbar({ admin }) {
  return (
    <nav className="navbar bg-white border-bottom px-4 py-3">
      {/* KIRI */}
      <div>
        <span className="fw-semibold">
          Administrator Dashboard
        </span>
      </div>

      {/* KANAN */}
      <div className="d-flex align-items-center gap-3">

        {/* NOTIFIKASI */}
        <NotifikasiAdminButton />

        {/* INFORMASI ADMIN */}
        <div className="text-end">
          <div className="fw-semibold small">
            {admin.nama}
          </div>

          <small className="text-secondary">
            Administrator
          </small>
        </div>

        {/* LOGOUT */}
        <LogoutButton />

      </div>
    </nav>
  );
}
