
"use client";

import { useState, useTransition } from "react";
import { submitUserPayment } from "@/app/actions/user/modules";
import { useRouter } from "next/navigation";

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

export default function PaymentForm({ bills, methods, selectedBill }) {
  const router = useRouter();

  const [tagihanId, setTagihanId] = useState(
    selectedBill ? String(selectedBill.id) : ""
  );

  const [metodeId, setMetodeId] = useState("");
  const [catatan, setCatatan] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [pending, startTransition] = useTransition();

  const selected = bills.find(
    item => String(item.id) === tagihanId
  );

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    const formData = new FormData();

    formData.set("tagihan_id", tagihanId);
    formData.set("metode_id", metodeId);
    formData.set("catatan", catatan);

    if (file) {
      formData.set("bukti_transfer", file);
    }

    startTransition(async () => {
      const result = await submitUserPayment(formData);

      setMessage({
        type: result.success ? "success" : "danger",
        text: result.message,
      });

      if (result.success) {
        router.refresh();
        router.push("/user/riwayat-pembayaran");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      {message && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label fw-semibold">
          Pilih Tagihan
        </label>

        <select
          className="form-select"
          value={tagihanId}
          onChange={e => setTagihanId(e.target.value)}
          required
        >
          <option value="">-- Pilih Tagihan --</option>

          {bills.map(item => (
            <option key={item.id} value={item.id}>
              {item.kode_tagihan} - {item.bulan}/{item.tahun} -
              {" "}{rupiah(item.jumlah_tagihan)}
            </option>
          ))}
        </select>
      </div>

      {selected && (
        <div className="bg-success-subtle rounded-3 p-3 mb-3">
          <small className="text-muted">Jumlah yang harus dibayar</small>
          <h4 className="fw-bold text-success mb-0">
            {rupiah(selected.jumlah_tagihan)}
          </h4>
        </div>
      )}

      <div className="mb-3">
        <label className="form-label fw-semibold">
          Metode Pembayaran
        </label>

        <div className="row g-2">
          {methods.map(method => (
            <div className="col-md-6" key={method.id}>
              <label
                className={`border rounded-3 p-3 d-block h-100 ${
                  String(metodeId) === String(method.id)
                    ? "border-success bg-success-subtle"
                    : ""
                }`}
                style={{ cursor: "pointer" }}
              >
                <input
                  type="radio"
                  className="form-check-input me-2"
                  name="metode"
                  value={method.id}
                  checked={String(metodeId) === String(method.id)}
                  onChange={() => setMetodeId(String(method.id))}
                />

                <strong className="text-capitalize">
                  {method.nama_metode}
                </strong>

                {method.nama_metode === "transfer" && (
                  <div className="small text-muted mt-2">
                    {method.nama_bank}
                  </div>
                )}

                {method.nama_metode === "qris" && (
                  <div className="small text-muted mt-2">
                    Pembayaran menggunakan QRIS
                  </div>
                )}
              </label>
            </div>
          ))}
        </div>
      </div>

      {methods.filter(
        method => String(method.id) === metodeId
      ).map(method => (
        <div
          key={method.id}
          className="alert alert-light border"
        >
          <h6 className="fw-bold mb-2">
            Instruksi Pembayaran
          </h6>

          {method.nama_metode === "transfer" && (
            <>
              <div className="small mb-1">
                Bank: <strong>{method.nama_bank || "-"}</strong>
              </div>
              <div className="small mb-1">
                Nomor Rekening: <strong>{method.nomor_rekening || "-"}</strong>
              </div>
              <div className="small mb-2">
                Atas Nama: <strong>{method.atas_nama || "-"}</strong>
              </div>
            </>
          )}

          {method.nama_metode === "qris" && method.gambar_qris && (
            <div className="mb-3">
              <img
                src={method.gambar_qris}
                alt="QRIS pembayaran"
                className="img-fluid rounded border"
                style={{ maxWidth: 250 }}
              />
            </div>
          )}

          <p className="small mb-0" style={{ whiteSpace: "pre-line" }}>
            {method.instruksi || "Silakan lakukan pembayaran sesuai metode yang dipilih."}
          </p>
        </div>
      ))}

      <div className="mb-3">
        <label className="form-label fw-semibold">
          Bukti Pembayaran
        </label>

        <input
          type="file"
          className="form-control"
          accept="image/jpeg,image/png,image/webp"
          onChange={e => setFile(e.target.files?.[0] || null)}
          required
        />

        <small className="text-muted">
          JPG, PNG, atau WEBP. Maksimal 5 MB.
        </small>

        {file && (
          <div className="small text-success mt-2">
            <i className="bi bi-check-circle me-1"></i>
            {file.name}
          </div>
        )}
      </div>

      <div className="mb-4">
        <label className="form-label fw-semibold">
          Catatan (Opsional)
        </label>

        <textarea
          className="form-control"
          rows="3"
          value={catatan}
          onChange={e => setCatatan(e.target.value)}
          maxLength={2000}
          placeholder="Tambahkan catatan pembayaran..."
        />
      </div>

      <button
        type="submit"
        className="btn btn-success w-100"
        disabled={pending || !tagihanId || !metodeId || !file}
      >
        {pending ? (
          <>
            <span className="spinner-border spinner-border-sm me-2"></span>
            Mengirim Pembayaran...
          </>
        ) : (
          <>
            <i className="bi bi-send me-2"></i>
            Kirim Bukti Pembayaran
          </>
        )}
      </button>
    </form>
  );
}
