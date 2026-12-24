
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";

import {
  getAdminUnreadNotificationCount,
} from "@/app/actions/admin/notifiasi";

export default function NotifikasiAdminButton() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let mounted = true;

    async function loadNotifications() {
      try {
        const count =
          await getAdminUnreadNotificationCount();

        if (mounted) {
          setTotal(count);
        }
      } catch (error) {
        console.error(
          "Gagal mengambil jumlah notifikasi:",
          error
        );
      }
    }

    // Ambil jumlah notifikasi saat komponen dimuat
    loadNotifications();

    // Perbarui setiap 5 detik
    const interval = setInterval(
      loadNotifications,
      5000
    );

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <Link
      href="/admin/notifikasi"
      className="btn btn-light border position-relative d-inline-flex align-items-center justify-content-center"
      style={{
        width: 42,
        height: 42,
      }}
      aria-label={`Notifikasi admin, ${total} belum dibaca`}
      title="Notifikasi"
    >
      <Bell size={20} />

      {total > 0 && (
        <span
          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          style={{
            fontSize: 10,
            minWidth: 19,
          }}
        >
          {total > 99 ? "99+" : total}
        </span>
      )}
    </Link>
  );
}
