import DashboardStats from "@/components/admin/DashboardStats";
import DashboardOverview from "@/components/admin/DashboardOverview";
import { getDashboardStats } from "@/app/actions/admin/dashboard";


export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="container-fluid py-3">

      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">
            Dashboard Admin
          </h4>
          <p className="text-secondary mb-0">
            Ringkasan informasi dan aktivitas Management Kos.
          </p>
        </div>

        <span className="badge bg-success-subtle text-success px-3 py-2">
          <i className="bi bi-circle-fill me-2 small" />
          Sistem Aktif
        </span>
      </div>

      <DashboardStats stats={stats} />

      <DashboardOverview stats={stats} />

    </div>
  );
}