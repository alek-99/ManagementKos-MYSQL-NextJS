"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BedDouble,
  Receipt,
  Wallet,
  History,
  UserRound,
} from "lucide-react";

const menus = [
  {
    label: "Dashboard",
    href: "/user/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Informasi Kamar",
    href: "/user/kamar",
    icon: BedDouble,
  },
  {
    label: "Tagihan Saya",
    href: "/user/tagihan",
    icon: Receipt,
  },
  {
    label: "Pembayaran",
    href: "/user/pembayaran",
    icon: Wallet,
  },
  {
    label: "Riwayat Pembayaran",
    href: "/user/riwayat-pembayaran",
    icon: History,
  },
  {
    label: "Profil Saya",
    href: "/user/profil",
    icon: UserRound,
  },
];

export default function UserSidebar() {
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
          <span className="text-success me-2">●</span>
          MANAGEMENT KOS
        </h5>

        <small className="text-secondary">
          Penghuni Panel
        </small>
      </div>

      <div className="p-3 flex-grow-1">
        <small className="text-secondary fw-bold px-2">
          MENU PENGHUNI
        </small>

        <div className="mt-3">
          {menus.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`d-flex align-items-center gap-3
                text-decoration-none rounded-2 px-3 py-2 mb-2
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

      <div className="p-3 border-top border-secondary">
        <small className="text-secondary">
          Management Kos v1.0
        </small>
      </div>
    </aside>
  );
}