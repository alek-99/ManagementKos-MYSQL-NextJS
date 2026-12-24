
import { requireRole } from "@/lib/auth";
import UserSidebar from "@/components/user/UserSidebar";
import UserTopbar from "@/components/user/UserTopbar";

export default async function UserLayout({ children }) {
  const session = await requireRole("user");

  return (
    <div
      className="d-flex bg-light"
      style={{ minHeight: "100vh" }}
    >
      {/* Sidebar desktop */}
      <div className="d-none d-lg-block">
        <UserSidebar />
      </div>

      <main
        className="flex-grow-1"
        style={{ minWidth: 0 }}
      >
        <UserTopbar session={session} />

        <div className="container-fluid p-3 p-lg-4">
          {children}
        </div>

        <footer className="bg-white border-top px-4 py-3">
          <div className="d-flex flex-wrap justify-content-between gap-2">
            <small className="text-muted">
              © {new Date().getFullYear()} Kos Management System
            </small>
            <small className="text-muted">
              Portal Penghuni
            </small>
          </div>
        </footer>
      </main>
    </div>
  );
}
