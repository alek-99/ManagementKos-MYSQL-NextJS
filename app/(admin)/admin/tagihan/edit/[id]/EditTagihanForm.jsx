
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { updateTagihan } from "@/app/actions/admin/tagihan";

export default function EditTagihanForm({ tagihan }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const [tanggal, setTanggal] = useState(
    String(tagihan.tanggal_tagihan).slice(0, 10)
  );
  const [tempo, setTempo] = useState(
    String(tagihan.jatuh_tempo).slice(0, 10)
  );
  const [jumlah, setJumlah] = useState(tagihan.jumlah_tagihan);
  const [keterangan, setKeterangan] = useState(
    tagihan.keterangan || ""
  );

  function submit(e) {
    e.preventDefault();

    const data = new FormData();
    data.set("tanggal_tagihan", tanggal);
    data.set("jatuh_tempo", tempo);
    data.set("jumlah_tagihan", jumlah);
    data.set("keterangan", keterangan);

    startTransition(async () => {
      const result = await updateTagihan(tagihan.id, data);

      if (result.error) {
        await Swal.fire("Gagal", result.error, "error");
        return;
      }

      await Swal.fire("Berhasil", result.success, "success");
      router.push("/admin/tagihan");
      router.refresh();
    });
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="fw-bold mb-0">Informasi Tagihan</h5>
      </div>

      <div className="card-body p-4">
        <div className="alert alert-light border">
          <div className="small text-secondary">Penghuni</div>
          <div className="fw-bold">{tagihan.nama_penghuni}</div>
          <div className="small text-secondary">
            Kamar {tagihan.nomor_kamar} · {tagihan.kode_tagihan}
          </div>
        </div>

        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Tanggal Tagihan
            </label>
            <input
              type="date"
              className="form-control"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Jatuh Tempo
            </label>
            <input
              type="date"
              className="form-control"
              value={tempo}
              min={tanggal}
              onChange={(e) => setTempo(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Jumlah Tagihan (Rp)
            </label>
            <input
              type="number"
              min="1"
              step="1"
              className="form-control"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">
              Keterangan
            </label>
            <textarea
              className="form-control"
              rows="4"
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-light border"
              onClick={() => router.back()}
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={pending}
              className="btn btn-primary"
            >
              {pending ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}