
import {
  getUserNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "@/app/actions/user/modules";

function tanggal(value) {
  return new Date(value).toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  });
}

function iconInfo(tipe) {
  const icons = {
    tagihan_baru: ["bi-receipt", "primary"],
    tagihan_jatuh_tempo: ["bi-calendar-event", "warning"],
    tagihan_terlambat: ["bi-exclamation-triangle", "danger"],
    pembayaran_baru: ["bi-wallet2", "info"],
    pembayaran_disetujui: ["bi-check-circle", "success"],
    pembayaran_ditolak: ["bi-x-circle", "danger"],
    informasi: ["bi-info-circle", "primary"],
    pengumuman: ["bi-megaphone", "success"],
  };

  return icons[tipe] || ["bi-bell", "secondary"];
}

export default async function NotifikasiPage() {
  const notifications = await getUserNotifications();

  const belumDibaca = notifications.filter(
    item => item.status === "belum_dibaca"
  ).length;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Notifikasi</h4>
          <p className="text-muted small mb-0">
            Informasi terbaru mengenai hunian dan pembayaran Anda.
          </p>
        </div>

        {belumDibaca > 0 && (
          <form action={markAllNotificationsRead}>
            <button className="btn btn-outline-success btn-sm">
              <i className="bi bi-check2-all me-1"></i>
              Tandai Semua Dibaca
            </button>
          </form>
        )}
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Total Notifikasi</small>
              <h4 className="fw-bold mb-0 mt-2">
                {notifications.length}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Belum Dibaca</small>
              <h4 className="fw-bold text-danger mb-0 mt-2">
                {belumDibaca}
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 p-3">
          <h6 className="fw-bold mb-0">
            Semua Notifikasi
          </h6>
        </div>

        <div className="card-body p-3">
          {notifications.length ? (
            notifications.map(item => {
              const [icon, color] = iconInfo(item.tipe);

              return (
                <div
                  key={item.id}
                  className={`d-flex gap-3 p-3 rounded-3 mb-2 ${
                    item.status === "belum_dibaca"
                      ? "bg-success-subtle"
                      : "bg-light"
                  }`}
                >
                  <div
                    className={`rounded-circle bg-white text-${color} d-flex align-items-center justify-content-center flex-shrink-0`}
                    style={{
                      width: 46,
                      height: 46,
                    }}
                  >
                    <i className={`bi ${icon} fs-5`}></i>
                  </div>

                  <div className="flex-grow-1">
                    <div className="d-flex flex-wrap justify-content-between gap-2">
                      <div className="fw-bold">
                        {item.judul}
                        {item.status === "belum_dibaca" && (
                          <span className="badge bg-danger ms-2">
                            Baru
                          </span>
                        )}
                      </div>

                      <small className="text-muted">
                        {tanggal(item.created_at)}
                      </small>
                    </div>

                    <p className="text-muted small mt-2 mb-2">
                      {item.pesan}
                    </p>

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                      <small className="text-muted text-capitalize">
                        {item.tipe.replaceAll("_", " ")}
                      </small>

                      {item.status === "belum_dibaca" && (
                        <form action={markNotificationRead.bind(null, item.id)}>
                          <button className="btn btn-sm btn-outline-success">
                            <i className="bi bi-check2 me-1"></i>
                            Tandai Dibaca
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-bell-slash fs-1 text-muted"></i>
              <h6 className="fw-bold mt-3">
                Belum Ada Notifikasi
              </h6>
              <p className="text-muted small mb-0">
                Notifikasi terbaru akan muncul di halaman ini.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
