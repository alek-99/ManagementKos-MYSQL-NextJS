import { requireRole } from "@/lib/auth";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminNavbar from "@/components/admin/AdminNavbar";

export default async function AdminLayout({ children }) {
  const admin = await requireRole("admin");

  return (
    <div className="d-flex min-vh-100 bg-light">
      <AdminSidebar />

      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <AdminNavbar admin={admin} />

        <main className="p-4">
          {children}
        </main>

        <footer className="bg-white border-top px-4 py-3">
          <small className="text-secondary">
            © 2026 Management Kos. All rights reserved.
          </small>
        </footer>
      </div>
    </div>
  );
}