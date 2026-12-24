
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
  {
    title: "MENU UTAMA",
    items: [
      {
        label: "Dashboard",
        href: "/user/dashboard",
        icon: "bi-grid-1x2-fill",
      },
    ],
  },
  {
    title: "INFORMASI KOS",
    items: [
      {
        label: "Informasi Kamar",
        href: "/user/kamar",
        icon: "bi-door-open-fill",
      },
      {
        label: "Tagihan Saya",
        href: "/user/tagihan",
        icon: "bi-receipt",
      },
      {
        label: "Pembayaran",
        href: "/user/pembayaran",
        icon: "bi-wallet2",
      },
      {
        label: "Riwayat Pembayaran",
        href: "/user/riwayat-pembayaran",
        icon: "bi-clock-history",
      },
    ],
  },
  {
    title: "AKUN SAYA",
    items: [
      {
        label: "Profil Saya",
        href: "/user/profil",
        icon: "bi-person-circle",
      },
      {
        label: "Notifikasi",
        href: "/user/notifikasi",
        icon: "bi-bell",
      },
    ],
  },
];

export default function UserSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="bg-white border-end d-flex flex-column"
      style={{
        width: "260px",
        minWidth: "260px",
        minHeight: "100vh",
      }}
    >
      {/* Brand */}
      <div className="px-4 py-4 border-bottom">
        <Link
          href="/user/dashboard"
          className="text-decoration-none d-flex align-items-center gap-2"
        >
          <div
            className="d-flex align-items-center justify-content-center rounded-3 text-white"
            style={{
              width: 42,
              height: 42,
              background: "#198754",
            }}
          >
            <i className="bi bi-house-door-fill fs-4"></i>
          </div>

          <div>
            <h5 className="fw-bold mb-0 text-dark">KOS<span className="text-success">KU</span></h5>
            <small className="text-muted">Resident Portal</small>
          </div>
        </Link>
      </div>

      {/* Profile */}
      <div className="p-3">
        <div className="rounded-3 p-3 bg-light d-flex align-items-center gap-2">
          <div
            className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center"
            style={{ width: 42, height: 42 }}
          >
            <i className="bi bi-person-fill fs-4"></i>
          </div>

          <div className="overflow-hidden">
            <div className="fw-semibold text-dark small">
              Area Penghuni
            </div>
            <small className="text-muted">Member Kos</small>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow-1 px-3 pb-3">
        {menus.map((group) => (
          <div key={group.title} className="mb-4">
            <div
              className="text-muted fw-semibold px-2 mb-2"
              style={{
                fontSize: "10px",
                letterSpacing: "1px",
              }}
            >
              {group.title}
            </div>

            {group.items.map((item) => {
              const active = pathname === item.href ||
                (item.href !== "/user/dashboard" &&
                  pathname.startsWith(item.href + "/"));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none mb-1 ${
                    active
                      ? "bg-success text-white"
                      : "text-secondary"
                  }`}
                  style={{
                    fontSize: "13px",
                    fontWeight: active ? 600 : 500,
                    transition: "all .2s",
                  }}
                >
                  <i className={`bi ${item.icon} fs-6`}></i>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-top p-3">
        <div className="text-center text-muted" style={{ fontSize: 11 }}>
          <i className="bi bi-shield-check me-1"></i>
          Kos Management System
          <div className="mt-1">© {new Date().getFullYear()}</div>
        </div>
      </div>
    </aside>
  );
}
