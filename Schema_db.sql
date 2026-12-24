
CREATE DATABASE db_management_kos;
USE db_management_kos;

-- 1. TABEL USERS
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','user') DEFAULT 'user',
    status ENUM('aktif','nonaktif') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. TABEL KAMAR
CREATE TABLE kamar (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nomor_kamar VARCHAR(30) NOT NULL UNIQUE,
    nama_kamar VARCHAR(100) NULL,
    harga_bulanan DECIMAL(12,2) NOT NULL,
    fasilitas TEXT NULL,
    status ENUM('tersedia','terisi','perbaikan') DEFAULT 'tersedia',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. TABEL PENGHUNI
CREATE TABLE penghuni (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    kamar_id BIGINT UNSIGNED NOT NULL,
    no_hp VARCHAR(20) NULL,
    alamat TEXT NULL,
    tanggal_masuk DATE NOT NULL,
    tanggal_keluar DATE NULL,
    status ENUM('aktif','keluar') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_penghuni_user
        FOREIGN KEY (user_id) REFERENCES users(id),

    CONSTRAINT fk_penghuni_kamar
        FOREIGN KEY (kamar_id) REFERENCES kamar(id)
);

-- 4. TABEL TAGIHAN
CREATE TABLE tagihan (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    penghuni_id BIGINT UNSIGNED NOT NULL,
    kode_tagihan VARCHAR(50) NOT NULL UNIQUE,
    bulan TINYINT UNSIGNED NOT NULL,
    tahun YEAR NOT NULL,
    tanggal_tagihan DATE NOT NULL,
    jatuh_tempo DATE NOT NULL,
    jumlah_tagihan DECIMAL(12,2) NOT NULL,
    status ENUM('belum_bayar','menunggu_verifikasi','lunas','terlambat')
        DEFAULT 'belum_bayar',
    keterangan TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_tagihan_penghuni
        FOREIGN KEY (penghuni_id) REFERENCES penghuni(id),

    UNIQUE KEY unique_tagihan (penghuni_id, bulan, tahun)
);

-- 5. TABEL METODE PEMBAYARAN
CREATE TABLE metode_pembayaran (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nama_metode ENUM('transfer','qris') NOT NULL,
    nama_bank VARCHAR(100) NULL,
    nomor_rekening VARCHAR(100) NULL,
    atas_nama VARCHAR(120) NULL,
    gambar_qris VARCHAR(255) NULL,
    instruksi TEXT NULL,
    status ENUM('aktif','nonaktif') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. TABEL PEMBAYARAN
CREATE TABLE pembayaran (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tagihan_id BIGINT UNSIGNED NOT NULL,
    metode_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    jumlah_bayar DECIMAL(12,2) NOT NULL,
    tanggal_bayar DATETIME NOT NULL,
    bukti_transfer VARCHAR(255) NULL,
    catatan TEXT NULL,
    status ENUM('menunggu','disetujui','ditolak')
        DEFAULT 'menunggu',
    diverifikasi_oleh BIGINT UNSIGNED NULL,
    tanggal_verifikasi DATETIME NULL,
    catatan_admin TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_pembayaran_tagihan
        FOREIGN KEY (tagihan_id) REFERENCES tagihan(id),

    CONSTRAINT fk_pembayaran_metode
        FOREIGN KEY (metode_id) REFERENCES metode_pembayaran(id),

    CONSTRAINT fk_pembayaran_user
        FOREIGN KEY (user_id) REFERENCES users(id),

    CONSTRAINT fk_pembayaran_verifikator
        FOREIGN KEY (diverifikasi_oleh) REFERENCES users(id)
);


-- 7. TABEL NOTIFIKASI
CREATE TABLE notifikasi (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    -- Penerima notifikasi
    user_id BIGINT UNSIGNED NOT NULL,

    -- Pengirim notifikasi (bisa admin atau user)
    pengirim_id BIGINT UNSIGNED NULL,

    -- Jenis notifikasi
    tipe ENUM(
        'tagihan_baru',
        'tagihan_jatuh_tempo',
        'tagihan_terlambat',
        'pembayaran_baru',
        'pembayaran_disetujui',
        'pembayaran_ditolak',
        'informasi',
        'pengumuman'
    ) NOT NULL,

    judul VARCHAR(150) NOT NULL,
    pesan TEXT NOT NULL,

    -- Referensi data terkait notifikasi
    referensi_tipe ENUM(
        'tagihan',
        'pembayaran',
        'kamar',
        'umum'
    ) DEFAULT 'umum',

    referensi_id BIGINT UNSIGNED NULL,

    -- Status notifikasi
    status ENUM(
        'belum_dibaca',
        'dibaca'
    ) DEFAULT 'belum_dibaca',

    dibaca_pada DATETIME NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_notifikasi_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_notifikasi_pengirim
        FOREIGN KEY (pengirim_id) REFERENCES users(id)
        ON DELETE SET NULL,

    INDEX idx_notifikasi_user (user_id),
    INDEX idx_notifikasi_status (status),
    INDEX idx_notifikasi_tipe (tipe),
    INDEX idx_notifikasi_created (created_at)
);
