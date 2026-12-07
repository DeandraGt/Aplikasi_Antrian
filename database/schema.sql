CREATE TABLE users (
    -- INT UNSIGNED: tidak ada id negatif, dan 4 miliar baris jauh lebih dari
    -- cukup. AUTO_INCREMENT membuat MySQL yang menentukan nilainya, sehingga
    -- dua permintaan bersamaan tidak mungkin mendapat id yang sama.
    id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name          VARCHAR(100) NOT NULL,
    -- UNIQUE: satu email satu akun. Constraint ini dijaga oleh database, bukan
    -- oleh kode. Validasi di server bisa dilewati — lewat SQL langsung, lewat
    -- skrip, lewat bug — sedangkan constraint tidak bisa.
    email         VARCHAR(150) NOT NULL,
    -- CHAR(60), bukan VARCHAR: hash bcrypt selalu tepat 60 karakter.
    -- Namanya password_hash, bukan password, supaya tidak pernah ada yang
    -- tergoda menyimpan kata sandi apa adanya (NFR-03). Pengisian dan
    -- pemeriksaannya dibangun pada Minggu 13.
    password_hash CHAR(60) NOT NULL,
    -- ENUM, bukan VARCHAR: daftar peran yang sah dijaga database. Menyimpan
    -- 'admin' huruf kecil atau 'ADMIM' salah ketik akan ditolak, bukan diterima
    -- diam-diam lalu menjadi bug perizinan.
    role          ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

CREATE TABLE queues (
    id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
    -- Nomor yang dibaca manusia: A001, A002 (PRD 29). Ia diturunkan dari id,
    -- sehingga keduanya tidak akan pernah berbeda.
    --
    -- Boleh NULL — dan itu memang mengherankan bila dibaca sekilas. Alasannya:
    -- nomornya baru dapat dihitung SESUDAH MySQL menentukan id, jadi barisnya
    -- masuk lebih dulu tanpa nomor, lalu langsung diperbarui. NULL-nya hanya
    -- hidup selama dua pernyataan SQL berturut-turut. Lihat createQueue pada
    -- server/src/services/queueService.js.
    --
    -- UNIQUE tetap dipasang sebagai jaring pengaman terakhir: seandainya ada
    -- yang keliru memasukkan nomor kembar, database menolaknya. (MySQL
    -- mengizinkan NULL berulang pada kolom UNIQUE — hanya nilai isi yang
    -- diperiksa keunikannya.)
    queue_number VARCHAR(10) NULL,
    -- Tiga status FR-03, dan hanya tiga. Perpindahan antar status
    -- (WAITING → CALLED → COMPLETED) dijaga oleh service, karena ia soal
    -- urutan kejadian — sesuatu yang tidak dapat dinyatakan sebagai constraint
    -- kolom.
    status       ENUM('WAITING', 'CALLED', 'COMPLETED') NOT NULL DEFAULT 'WAITING',
    created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    -- NULL berarti "belum terjadi", dan itu keterangan yang sesungguhnya:
    -- antrean yang belum dipanggil memang tidak punya waktu dipanggil.
    -- Mengisinya dengan tanggal palsu seperti 1970-01-01 akan membuat laporan
    -- Minggu 14 menghitung yang tidak pernah terjadi.
    --
    -- DEFAULT NULL ditulis eksplisit: kolom TIMESTAMP yang pertama di sebuah
    -- tabel bisa mendapat CURRENT_TIMESTAMP otomatis dari MySQL bila dibiarkan.
    called_at    TIMESTAMP NULL DEFAULT NULL,
    completed_at TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_queues_queue_number (queue_number),
    -- Index untuk satu pertanyaan yang paling sering ditanyakan aplikasi ini:
    -- "antrean WAITING mana yang paling tua?" (PRD 29)
    --
    --   SELECT * FROM queues WHERE status = 'WAITING'
    --   ORDER BY created_at ASC LIMIT 1
    --
    -- Urutan kolomnya mengikuti urutan pemakaian: disaring dulu menurut status,
    -- lalu diurutkan menurut created_at. Dibalik, index-nya tidak terpakai.
    --
    -- Pada lima baris, index ini tidak ada gunanya — MySQL membaca seluruh tabel
    -- lebih cepat daripada membuka index. Ia dipasang sekarang supaya alasannya
    -- terbaca bersama schema-nya, dan pengukurannya dilakukan pada Minggu 14.
    KEY idx_queues_status_created (status, created_at)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Catatan: mengapa TIDAK ada foreign key di antara kedua tabel
-- -----------------------------------------------------------------------------
-- PRD 28 menggambarkan users dan queues bersebelahan, dan menambahkan bahwa
-- bila MVP tidak memerlukan kepemilikan antrean oleh user, modelnya boleh
-- disederhanakan.
--
-- QueueApp memang tidak memerlukannya. Pengunjung mengambil nomor TANPA akun
-- (FR-02) — itu inti kemudahannya. Menambahkan queues.user_id berarti
-- menyimpan kolom yang selalu NULL, dan foreign key yang tidak pernah menunjuk
-- ke mana-mana.
--
-- Relasi antar tabel baru punya arti bila ada pertanyaan yang membutuhkannya.
-- Sampai pertanyaan itu muncul, kolomnya tidak dibuat.
-- =============================================================================