import Link from "next/link";
import { notFound } from "next/navigation";
import pool from "@/lib/db";
import { requireRole } from "@/lib/auth";
import EditTagihanForm from "./EditTagihanForm";

export default async function EditTagihanPage({ params }) {
  await requireRole("admin");

  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const [rows] = await pool.execute(
    `SELECT t.*, u.nama AS nama_penghuni,
            k.nomor_kamar
     FROM tagihan t
     JOIN penghuni p ON p.id = t.penghuni_id
     JOIN users u ON u.id = p.user_id
     JOIN kamar k ON k.id = p.kamar_id
     WHERE t.id = ?
     LIMIT 1`,
    [Number(id)]
  );

  if (!rows.length) notFound();

  const tagihan = rows[0];

  if (!["belum_bayar", "terlambat"].includes(tagihan.status)) {
    notFound();
  }

  return (
    <div className="container-fluid py-3">
      <Link
        href="/admin/tagihan"
        className="text-decoration-none text-secondary"
      >
        <i className="bi bi-arrow-left me-2"></i>
        Kembali
      </Link>

      <h3 className="fw-bold mt-3 mb-1">Edit Tagihan</h3>
      <p className="text-secondary">
        Perbarui informasi tagihan penghuni.
      </p>

      <div className="row">
        <div className="col-lg-8">
          <EditTagihanForm tagihan={JSON.parse(JSON.stringify(tagihan))} />
        </div>
      </div>
    </div>
  );
}