
import { getUserProfile } from "@/app/actions/user/modules";
import ProfileForm from "@/components/user/ProfileForm";

export const dynamic = "force-dynamic";

export default async function ProfilPage() {
  const profile = await getUserProfile();

  if (!profile) {
    return (
      <div className="alert alert-warning">
        Data profil tidak ditemukan.
      </div>
    );
  }

  const tanggal = profile.created_at
    ? new Date(profile.created_at).toLocaleDateString("id-ID", {
        dateStyle: "long",
        timeZone: "Asia/Jakarta",
      })
    : "-";

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Profil Saya</h4>
        <p className="text-muted small mb-0">
          Kelola informasi akun dan data pribadi Anda.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center p-4">
              <div
                className="rounded-circle bg-success-subtle text-success mx-auto d-flex align-items-center justify-content-center"
                style={{
                  width: 90,
                  height: 90,
                }}
              >
                <i className="bi bi-person-fill" style={{ fontSize: 45 }}></i>
              </div>

              <h5 className="fw-bold mt-3 mb-1">
                {profile.nama}
              </h5>

              <p className="text-muted small mb-3">
                {profile.email}
              </p>

              <span className="badge bg-success-subtle text-success px-3 py-2">
                <i className="bi bi-person-check me-1"></i>
                Penghuni
              </span>

              <hr />

              <div className="text-start">
                <small className="text-muted">Nomor Kamar</small>
                <div className="fw-semibold mb-3">
                  {profile.nomor_kamar || "-"}
                </div>

                <small className="text-muted">Tanggal Bergabung</small>
                <div className="fw-semibold mb-3">
                  {tanggal}
                </div>

                <small className="text-muted">Status Penghuni</small>
                <div className="mt-1">
                  <span className="badge bg-success-subtle text-success">
                    {profile.status_penghuni || "Belum terdaftar"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 p-3">
              <h6 className="fw-bold mb-0">
                <i className="bi bi-person-gear text-success me-2"></i>
                Edit Informasi Profil
              </h6>
            </div>

            <div className="card-body p-4">
              <ProfileForm profile={profile} />
            </div>
          </div>

          <div className="alert alert-info border-0 mt-3 small">
            <i className="bi bi-info-circle me-2"></i>
            Nomor kamar, tanggal masuk, dan status penghuni
            dikelola oleh administrator kos.
          </div>
        </div>
      </div>
    </div>
  );
}
