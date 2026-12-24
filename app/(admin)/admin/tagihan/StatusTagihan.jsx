"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { updateStatusTagihan } from "@/app/actions/admin/tagihan";

export default function StatusTagihan({ id, status }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [value, setValue] = useState(status);

  if (!["belum_bayar", "terlambat"].includes(status)) {
    return null;
  }

  function submit() {
    if (value === status) return;

    startTransition(async () => {
      const result = await updateStatusTagihan(id, value);

      if (result.error) {
        await Swal.fire("Gagal", result.error, "error");
        return;
      }

      await Swal.fire("Berhasil", result.success, "success");
      router.refresh();
    });
  }

  return (
    <div className="card border-0 shadow-sm mt-3">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Pengaturan Status</h6>

        <select
          className="form-select mb-3"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        >
          <option value="belum_bayar">Belum Bayar</option>
          <option value="terlambat">Terlambat</option>
        </select>

        <button
          className="btn btn-primary w-100"
          onClick={submit}
          disabled={pending || value === status}
        >
          {pending ? "Menyimpan..." : "Simpan Status"}
        </button>

        <small className="text-secondary d-block mt-2">
          Status lunas dan menunggu verifikasi dikelola melalui proses pembayaran.
        </small>
      </div>
    </div>
  );
}   