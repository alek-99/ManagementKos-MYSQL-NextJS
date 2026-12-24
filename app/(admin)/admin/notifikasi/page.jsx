
import Link from "next/link";

import {
  Bell,
  CheckCheck,
  CreditCard,
  Clock,
  ArrowUpRight,
  Inbox,
  UserRound,
} from "lucide-react";

import {
  getAdminNotifications,
  markAdminNotificationRead,
  markAllAdminNotificationsRead,
} from "@/app/actions/admin/notifiasi";

export const metadata = {
  title: "Notifikasi | Admin Kos Management",
  description: "Pusat notifikasi administrator Kos Management.",
};

function formatTanggal(value) {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function getLinkNotifikasi(item) {
  if (
    item.referensi_tipe === "pembayaran" &&
    item.referensi_id
  ) {
    return `/admin/pembayaran/detail/${item.referensi_id}`;
  }

  return "/admin/notifikasi";
}

export default async function NotifikasiAdminPage() {
  const notifications = await getAdminNotifications();

  const unread = notifications.filter(
    (item) => item.status === "belum_dibaca"
  ).length;

  return (
    <div className="container-fluid py-3">

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <Bell size={23} className="text-primary" />

            <h4 className="mb-0 fw-bold">
              Notifikasi
            </h4>
          </div>

          <p className="text-muted mb-0">
            Informasi dan aktivitas terbaru sistem kos.
          </p>
        </div>

        {unread > 0 && (
          <form action={markAllAdminNotificationsRead}>
            <button
              type="submit"
              className="btn btn-outline-primary"
            >
              <CheckCheck size={17} className="me-2" />
              Tandai Semua Dibaca
            </button>
          </form>
        )}

      </div>

      {/* STATISTIK */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-primary-subtle text-primary p-3 rounded">
                <Bell size={23} />
              </div>

              <div>
                <div className="text-muted small">
                  Total Notifikasi
                </div>

                <h4 className="fw-bold mb-0">
                  {notifications.length}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-warning-subtle text-warning p-3 rounded">
                <Clock size={23} />
              </div>

              <div>
                <div className="text-muted small">
                  Belum Dibaca
                </div>

                <h4 className="fw-bold mb-0">
                  {unread}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-success-subtle text-success p-3 rounded">
                <CheckCheck size={23} />
              </div>

              <div>
                <div className="text-muted small">
                  Sudah Dibaca
                </div>

                <h4 className="fw-bold mb-0">
                  {notifications.length - unread}
                </h4>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* DAFTAR NOTIFIKASI */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white py-3">
          <h6 className="fw-bold mb-0">
            Semua Notifikasi
          </h6>
        </div>

        <div className="card-body p-0">

          {notifications.length === 0 ? (

            <div className="text-center py-5">

              <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                <Inbox size={35} className="text-secondary" />
              </div>

              <h6 className="fw-bold">
                Belum Ada Notifikasi
              </h6>

              <p className="text-muted small mb-0">
                Notifikasi aktivitas sistem akan muncul di sini.
              </p>

            </div>

          ) : (

            <div className="list-group list-group-flush">

              {notifications.map((item) => {
                const isUnread =
                  item.status === "belum_dibaca";

                const isPayment =
                  item.tipe === "pembayaran_baru";

                const href = getLinkNotifikasi(item);

                return (
                  <div
                    key={item.id}
                    className={`list-group-item p-3 ${
                      isUnread ? "bg-light" : ""
                    }`}
                  >

                    <div className="d-flex align-items-start gap-3">

                      {/* ICON */}
                      <div
                        className={`rounded p-3 flex-shrink-0 ${
                          isPayment
                            ? "bg-primary-subtle text-primary"
                            : "bg-secondary-subtle text-secondary"
                        }`}
                      >
                        {isPayment ? (
                          <CreditCard size={22} />
                        ) : (
                          <Bell size={22} />
                        )}
                      </div>

                      {/* KONTEN */}
                      <div className="flex-grow-1 min-width-0">

                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">

                          <h6 className="fw-bold mb-0">
                            {item.judul}
                          </h6>

                          {isUnread && (
                            <span className="badge bg-primary">
                              Baru
                            </span>
                          )}

                          {isPayment && (
                            <span className="badge bg-info-subtle text-info-emphasis">
                              Pembayaran
                            </span>
                          )}

                        </div>

                        <p className="text-secondary mb-2">
                          {item.pesan}
                        </p>

                        <div className="d-flex flex-wrap gap-3 text-muted small">

                          {item.nama_pengirim && (
                            <span>
                              <UserRound
                                size={14}
                                className="me-1"
                              />
                              {item.nama_pengirim}
                            </span>
                          )}

                          <span>
                            <Clock
                              size={14}
                              className="me-1"
                            />
                            {formatTanggal(item.created_at)}
                          </span>

                        </div>

                        <div className="d-flex flex-wrap gap-2 mt-3">

                          <Link
                            href={href}
                            className="btn btn-sm btn-primary"
                          >
                            {isPayment
                              ? "Periksa Pembayaran"
                              : "Lihat Detail"}

                            <ArrowUpRight
                              size={15}
                              className="ms-1"
                            />
                          </Link>

                          {isUnread && (
                            <form
                              action={markAdminNotificationRead}
                            >
                              <input
                                type="hidden"
                                name="id"
                                value={item.id}
                              />

                              <button
                                type="submit"
                                className="btn btn-sm btn-outline-secondary"
                              >
                                <CheckCheck
                                  size={15}
                                  className="me-1"
                                />
                                Tandai Dibaca
                              </button>
                            </form>
                          )}

                        </div>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}
