
"use client";

import { useState, useTransition } from "react";
import { updateUserProfile } from "@/app/actions/user/modules";

export default function ProfileForm({ profile }) {
  const [pending, startTransition] = useTransition();

  const [form, setForm] = useState({
    nama: profile.nama || "",
    email: profile.email || "",
    no_hp: profile.no_hp || "",
    alamat: profile.alamat || "",
  });

  const [message, setMessage] = useState(null);

  function updateField(name, value) {
    setForm(current => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.set(key, value);
    });

    startTransition(async () => {
      const result = await updateUserProfile(formData);

      setMessage({
        type: result.success ? "success" : "danger",
        text: result.message,
      });
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      {message && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Nama Lengkap
          </label>

          <input
            type="text"
            className="form-control"
            value={form.nama}
            onChange={e => updateField("nama", e.target.value)}
            maxLength={120}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Email
          </label>

          <input
            type="email"
            className="form-control"
            value={form.email}
            onChange={e => updateField("email", e.target.value)}
            maxLength={150}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Nomor HP
          </label>

          <input
            type="tel"
            className="form-control"
            value={form.no_hp}
            onChange={e => updateField("no_hp", e.target.value)}
            maxLength={20}
            placeholder="08xxxxxxxxxx"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Status Akun
          </label>

          <input
            className="form-control"
            value={profile.status_akun}
            disabled
          />
        </div>

        <div className="col-12">
          <label className="form-label fw-semibold">
            Alamat
          </label>

          <textarea
            className="form-control"
            rows="4"
            value={form.alamat}
            onChange={e => updateField("alamat", e.target.value)}
            maxLength={5000}
            placeholder="Masukkan alamat lengkap..."
          />
        </div>
      </div>

      <div className="d-flex justify-content-end mt-4">
        <button
          type="submit"
          disabled={pending}
          className="btn btn-success"
        >
          {pending ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Menyimpan...
            </>
          ) : (
            <>
              <i className="bi bi-save me-2"></i>
              Simpan Perubahan
            </>
          )}
        </button>
      </div>
    </form>
  );
}
