"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BedDouble,
  Users,
  Receipt,
  CreditCard,
  Settings,
  Wallet,
  UserRound,
} from "lucide-react";

const menus = [
  {
    title: "MENU UTAMA",
    items: [
      {
        label: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "MANAJEMEN KOS",
    items: [
      {
        label: "Data Kamar",
        href: "/admin/kamar",
        icon: BedDouble,
      },
      {
        label: "Data Penghuni",
        href: "/admin/penghuni",
        icon: Users,
      },
      {
        label: "Data Pengguna",
        href: "/admin/pengguna",
        icon: UserRound,
      },
    ],
  },
  {
    title: "KEUANGAN",
    items: [
      {
        label: "Tagihan",
        href: "/admin/tagihan",
        icon: Receipt,
      },
      {
        label: "Pembayaran",
        href: "/admin/pembayaran",
        icon: Wallet,
      },
      {
        label: "Metode Pembayaran",
        href: "/admin/metode-pembayaran",
        icon: CreditCard,
      },
    ],
  },
  {
    title: "PENGATURAN",
    items: [
      {
        label: "Pengaturan",
        href: "/admin/pengaturan",
        icon: Settings,
      },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="bg-dark text-white d-flex flex-column"
      style={{
        width: 260,
        minHeight: "100vh",
        flexShrink: 0,
      }}
    >
      <div className="p-4 border-bottom border-secondary">
        <h5 className="fw-bold mb-1">
          <i className="text-success me-2">●</i>
          MANAGEMENT KOS
        </h5>
        <small className="text-secondary">
          Administrator Panel
        </small>
      </div>

      <div className="p-3 flex-grow-1">
        {menus.map((group) => (
          <div key={group.title} className="mb-4">
            <small className="text-secondary fw-bold px-2">
              {group.title}
            </small>

            <div className="mt-2">
              {group.items.map((item) => {
                const Icon = item.icon;

                const active =
                  pathname === item.href ||
                  (item.href !== "/admin/dashboard" &&
                    pathname.startsWith(item.href + "/"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`d-flex align-items-center gap-3
                    text-decoration-none rounded-2 px-3 py-2 mb-1
                    ${
                      active
                        ? "bg-success text-white"
                        : "text-white-50"
                    }`}
                  >
                    <Icon size={19} />
                    <span className="small fw-semibold">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-top border-secondary">
        <small className="text-secondary">
          Management Kos v1.0
        </small>
      </div>
    </aside>
  );
}