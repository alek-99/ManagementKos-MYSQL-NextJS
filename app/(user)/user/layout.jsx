import { requireRole } from "@/lib/auth";

import UserSidebar from "@/components/user/UserSidebar";
import UserNavbar from "@/components/user/UserNavbar";

export default async function UserLayout({ children }) {
  const user = await requireRole("user");

  return (
    <div className="d-flex min-vh-100 bg-light">
      <UserSidebar />

      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <UserNavbar user={user} />

        <main className="p-4">
          {children}
        </main>

        <footer className="bg-white border-top px-4 py-3">
          <small className="text-secondary">
            © 2026 Management Kos
          </small>
        </footer>
      </div>
    </div>
  );
}