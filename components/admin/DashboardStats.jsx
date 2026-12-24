"use client";

import {
  Users,
  DoorOpen,
  Receipt,
  Wallet,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Wrench,
} from "lucide-react";

const formatNumber = (value) =>
  Number(value || 0).toLocaleString("id-ID");

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value || 0);

export default function DashboardStats({ stats }) {
  const cards = [
    {
      title: "Total Penghuni",
      value: formatNumber(stats.penghuni.aktif),
      description: `${formatNumber(stats.penghuni.keluar)} penghuni keluar`,
      icon: Users,
      color: "primary",
      bg: "bg-primary-subtle",
      text: "text-primary",
    },
    {
      title: "Total Kamar",
      value: formatNumber(stats.kamar.total),
      description: `${formatNumber(stats.kamar.tersedia)} kamar tersedia`,
      icon: DoorOpen,
      color: "success",
      bg: "bg-success-subtle",
      text: "text-success",
    },
    {
      title: "Tagihan Belum Lunas",
      value: formatNumber(
        Number(stats.tagihan.belum_bayar) +
        Number(stats.tagihan.terlambat)
      ),
      description: `${formatNumber(stats.terlambat)} tagihan terlambat`,
      icon: Receipt,
      color: "warning",
      bg: "bg-warning-subtle",
      text: "text-warning-emphasis",
    },
    {
      title: "Pendapatan Bulan Ini",
      value: formatRupiah(stats.pembayaran.total_pendapatan),
      description: `${formatNumber(stats.pembayaran.total)} pembayaran disetujui`,
      icon: Wallet,
      color: "info",
      bg: "bg-info-subtle",
      text: "text-info-emphasis",
    },
  ];

  return (
    <div className="row g-3 mb-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="col-12 col-sm-6 col-xl-3" key={card.title}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-3 p-lg-4">
                <div className="d-flex align-items-start justify-content-between">
                  <div>
                    <p className="text-secondary small fw-semibold mb-2">
                      {card.title}
                    </p>

                    <h3 className="fw-bold mb-2 text-dark">
                      {card.value}
                    </h3>

                    <small className="text-secondary">
                      {card.description}
                    </small>
                  </div>

                  <div
                    className={`${card.bg} ${card.text} rounded-3 p-3`}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}