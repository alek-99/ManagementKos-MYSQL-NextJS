
import { getUserRoom } from "@/app/actions/user/modules";

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function tanggal(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

export default async function KamarPage() {
  const kamar = await getUserRoom();

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Informasi Kamar</h4>
        <p className="text-muted small mb-0">
          Informasi kamar yang sedang atau pernah Anda tempati.
        </p>
      </div>

      {!kamar ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <i className="bi bi-house-x fs-1 text-muted"></i>
            <h6 className="fw-bold mt-3">Data kamar belum tersedia</h6>
            <p className="text-muted small mb-0">
              Silakan hubungi administrator kos.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="card border-0 shadow-sm mb-4 overflow-hidden">
            <div
              className="p-4 text-white"
              style={{
                background: "linear-gradient(110deg,#145c3b,#198754)",
              }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <span className="badge bg-white text-success mb-2">
                    INFORMASI HUNIAN
                  </span>
                  <h2 className="fw-bold mb-1">
                    Kamar {kamar.nomor_kamar}
                  </h2>
                  <p className="mb-0 opacity-75">
                    {kamar.nama_kamar || "Kamar penghuni"}
                  </p>
                </div>

                <i className="bi bi-house-door fs-1 opacity-50"></i>
              </div>
            </div>

            <div className="card-body p-4">
              <div className="row g-4">
                <div className="col-md-6">
                  <small className="text-muted">Harga Bulanan</small>
                  <h4 className="fw-bold text-success">
                    {rupiah(kamar.harga_bulanan)}
                  </h4>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Status Kamar</small>
                  <div className="mt-1">
                    <span className={`badge ${
                      kamar.status_kamar === "terisi"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}>
                      {kamar.status_kamar}
                    </span>
                  </div>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Tanggal Masuk</small>
                  <h6 className="fw-semibold mt-1">
                    {tanggal(kamar.tanggal_masuk)}
                  </h6>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Tanggal Keluar</small>
                  <h6 className="fw-semibold mt-1">
                    {tanggal(kamar.tanggal_keluar)}
                  </h6>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Status Penghuni</small>
                  <div className="mt-1">
                    <span className={`badge ${
                      kamar.status_penghuni === "aktif"
                        ? "bg-success-subtle text-success"
                        : "bg-secondary-subtle text-secondary"
                    }`}>
                      {kamar.status_penghuni}
                    </span>
                  </div>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Nomor HP</small>
                  <h6 className="fw-semibold mt-1">
                    {kamar.no_hp || "-"}
                  </h6>
                </div>
              </div>

              <hr />

              <h6 className="fw-bold mb-3">
                <i className="bi bi-stars text-success me-2"></i>
                Fasilitas Kamar
              </h6>

              <div className="bg-light rounded-3 p-3">
                {kamar.fasilitas ? (
                  <p className="mb-0" style={{ whiteSpace: "pre-line" }}>
                    {kamar.fasilitas}
                  </p>
                ) : (
                  <span className="text-muted small">
                    Belum ada informasi fasilitas.
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-2">
                <i className="bi bi-info-circle text-success me-2"></i>
                Informasi
              </h6>
              <p className="text-muted small mb-0">
                Perubahan kamar, harga sewa, dan fasilitas hanya dapat
                dilakukan oleh administrator kos. Hubungi admin jika
                terdapat informasi yang tidak sesuai.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
