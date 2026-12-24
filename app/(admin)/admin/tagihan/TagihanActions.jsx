
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { deleteTagihan } from "@/app/actions/admin/tagihan";

export default function TagihanActions({ id, status }) {
  const router = useRouter();

  async function handleDelete() {
    const result = await Swal.fire({
      title: "Hapus Tagihan?",
      text: "Tagihan yang memiliki transaksi pembayaran tidak dapat dihapus.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#dc3545",
    });

    if (!result.isConfirmed) return;

    const response = await deleteTagihan(id);

    if (response.error) {
      await Swal.fire("Gagal!", response.error, "error");
      return;
    }

    await Swal.fire("Berhasil!", response.success, "success");
    router.refresh();
  }

  return (
    <div className="d-flex justify-content-end gap-1">
      <Link
        href={`/admin/tagihan/detail/${id}`}
        className="btn btn-sm btn-outline-primary"
        title="Detail"
      >
        <i className="bi bi-eye"></i>
      </Link>

      {["belum_bayar", "terlambat"].includes(status) && (
        <>
          <Link
            href={`/admin/tagihan/edit/${id}`}
            className="btn btn-sm btn-outline-warning"
            title="Edit"
          >
            <i className="bi bi-pencil-square"></i>
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            className="btn btn-sm btn-outline-danger"
            title="Hapus"
          >
            <i className="bi bi-trash"></i>
          </button>
        </>
      )}
    </div>
  );
}
