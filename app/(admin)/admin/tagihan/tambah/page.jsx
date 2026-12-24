
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import { generateTagihan } from "@/app/actions/admin/tagihan";

const bulan = [
  "Januari", "Februari", "Maret", "April",
  "Mei", "Juni", "Juli", "Agustus",
  "September", "Oktober", "November", "Desember",
];

export default function TambahTagihanPage() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const now = new Date();
  const [periode, setPeriode] = useState(now.getMonth() + 1);
  const [tahun, setTahun] = useState(now.getFullYear());

  const [tanggalTagihan, setTanggalTagihan] = useState(
    `${tahun}-${String(periode).padStart(2, "0")}-01`
  );

  const [jatuhTempo, setJatuhTempo] = useState(
    `${tahun}-${String(periode).padStart(2, "0")}-10`
  );

  const [keterangan, setKeterangan] = useState(
    "Tagihan sewa kamar bulanan."
  );

  function handlePeriodeChange(nextBulan, nextTahun) {
    const month = String(nextBulan).padStart(2, "0");

    setTanggalTagihan(`${nextTahun}-${month}-01`);
    setJatuhTempo(`${nextTahun}-${month}-10`);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData();
    formData.set("bulan", String(periode));
    formData.set("tahun", String(tahun));
    formData.set("tanggal_tagihan", tanggalTagihan);
    formData.set("jatuh_tempo", jatuhTempo);
    formData.set("keterangan", keterangan);

    startTransition(async () => {
      const result = await generateTagihan(formData);

      if (result.error) {
        await Swal.fire("Gagal!", result.error, "error");
        return;
      }

      await Swal.fire("Berhasil!", result.success, "success");
      router.push("/admin/tagihan");
      router.refresh();
    });
  }

  return (
    <div className="container-fluid py-3">
      <div className="mb-4">
        <Link
          href="/admin/tagihan"
          className="text-decoration-none text-secondary small"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke Tagihan
        </Link>

        <h3 className="fw-bold mt-2 mb-1">Generate Tagihan</h3>
        <p className="text-secondary mb-0">
          Buat tagihan otomatis berdasarkan harga kamar penghuni aktif.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-xl-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-receipt-cutoff me-2 text-primary"></i>
                Form Generate Tagihan
              </h5>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="alert alert-info border-0">
                  <i className="bi bi-info-circle me-2"></i>
                  Sistem akan mengambil nominal dari harga bulanan kamar
                  masing-masing penghuni. Tagihan yang sudah ada tidak akan
                  dibuat ulang.
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Bulan Tagihan
                    </label>
                    <select
                      className="form-select"
                      value={periode}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setPeriode(value);
                        handlePeriodeChange(value, tahun);
                      }}
                    >
                      {bulan.map((item, index) => (
                        <option key={index} value={index + 1}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Tahun Tagihan
                    </label>
                    <input
                      type="number"
                      min="2020"
                      max="2100"
                      className="form-control"
                      value={tahun}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setTahun(value);
                        handlePeriodeChange(periode, value);
                      }}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Tanggal Tagihan
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      value={tanggalTagihan}
                      onChange={(e) => setTanggalTagihan(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Jatuh Tempo
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      value={jatuhTempo}
                      onChange={(e) => setJatuhTempo(e.target.value)}
                      min={tanggalTagihan}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Keterangan
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={keterangan}
                      onChange={(e) => setKeterangan(e.target.value)}
                      placeholder="Keterangan tagihan..."
                    />
                  </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex justify-content-end gap-2">
                  <Link
                    href="/admin/tagihan"
                    className="btn btn-light border"
                  >
                    Batal
                  </Link>

                  <button
                    type="submit"
                    disabled={pending}
                    className="btn btn-primary px-4"
                  >
                    {pending ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Memproses...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-lightning-charge me-2"></i>
                        Generate Sekarang
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="card border-0 shadow-sm mt-3">
            <div className="card-body">
              <h6 className="fw-bold">
                <i className="bi bi-shield-check text-success me-2"></i>
                Ketentuan Generate
              </h6>
              <ul className="text-secondary small mb-0">
                <li>Hanya penghuni dengan status aktif yang diproses.</li>
                <li>Akun pengguna harus berstatus aktif.</li>
                <li>Nominal diambil dari harga kamar saat generate.</li>
                <li>Tagihan ganda untuk periode yang sama akan dilewati.</li>
                <li>Tagihan baru memiliki status Belum Bayar.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
