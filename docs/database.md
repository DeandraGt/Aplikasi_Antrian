# Basis Data QueueApp

Dokumen ini menjelaskan basis data MySQL yang dipakai QueueApp sejak Week 10: struktur tabel, alasan di balik tiap keputusan, cara data masuk, dan cara memeriksanya.

Sumber kebenaran strukturnya adalah `database/schema.sql`. Dokumen ini menerangkan alasannya, bukan menggantikan berkas itu.

## Ringkasan

- Basis data: MySQL 8.0, dijalankan oleh service `mysql` pada `docker-compose.yml`.
- Dua tabel: `users` dan `queues`.
- Schema dan data awal dimuat otomatis dari folder `database/` saat volume MySQL masih kosong.
- Data disimpan di volume `mysql_data`, sehingga tetap ada setelah kontainer dihentikan atau dihapus.
- Server membuka satu koneksi saat menyala (`server/src/config/database.js`) dan semua query memakai SQL berparameter.

## ERD

```mermaid
erDiagram
    users {
        INT_UNSIGNED id PK
        VARCHAR_100 name
        VARCHAR_150 email UK
        CHAR_60 password_hash
        ENUM role "USER atau ADMIN"
        TIMESTAMP created_at
    }

    queues {
        INT_UNSIGNED id PK
        VARCHAR_10 queue_number UK "boleh NULL sesaat"
        ENUM status "WAITING, CALLED, COMPLETED"
        TIMESTAMP created_at
        TIMESTAMP called_at "NULL = belum dipanggil"
        TIMESTAMP completed_at "NULL = belum selesai"
    }
```

Kedua tabel sengaja **tidak punya relasi** (lihat bagian "Mengapa tanpa foreign key").

## Tabel `users`

Disiapkan untuk login petugas. Belum dipakai endpoint mana pun pada Week 10.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `INT UNSIGNED`, `AUTO_INCREMENT`, PK | Tidak ada id negatif. `AUTO_INCREMENT` membuat MySQL yang menentukan nilainya, sehingga dua permintaan bersamaan tidak mungkin mendapat id yang sama. |
| `name` | `VARCHAR(100)`, `NOT NULL` | Nama petugas. |
| `email` | `VARCHAR(150)`, `NOT NULL`, `UNIQUE` | Satu email satu akun. Dijaga oleh database, bukan hanya oleh kode, karena validasi di server bisa terlewati (lewat SQL langsung, skrip, atau bug). |
| `password_hash` | `CHAR(60)`, `NOT NULL` | Hash bcrypt, selalu tepat 60 karakter. Namanya `password_hash`, bukan `password`, supaya tidak ada yang tergoda menyimpan kata sandi apa adanya (NFR-03). Pengisian dan pemeriksaannya dibangun pada Week 13. |
| `role` | `ENUM('USER','ADMIN')`, `NOT NULL`, bawaan `USER` | Daftar peran yang sah dijaga database. Nilai salah ketik seperti `ADMIM` ditolak, bukan diterima diam-diam lalu menjadi bug perizinan. |
| `created_at` | `TIMESTAMP`, `NOT NULL`, bawaan `CURRENT_TIMESTAMP` | Waktu akun dibuat. |

## Tabel `queues`

Inti aplikasi: satu baris per nomor antrean.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `INT UNSIGNED`, `AUTO_INCREMENT`, PK | Ditentukan MySQL. Nomor antrean diturunkan dari kolom ini. |
| `queue_number` | `VARCHAR(10)`, **`NULL` diizinkan**, `UNIQUE` | Nomor yang dibaca manusia: `A001`, `A002`, dan seterusnya (PRD 29). Lihat penjelasan di bawah. |
| `status` | `ENUM('WAITING','CALLED','COMPLETED')`, `NOT NULL`, bawaan `WAITING` | Tiga status FR-03, dan hanya tiga. Perpindahan antar status (WAITING → CALLED → COMPLETED) dijaga oleh service, karena itu soal urutan kejadian yang tidak dapat dinyatakan sebagai constraint kolom. |
| `created_at` | `TIMESTAMP`, `NOT NULL`, bawaan `CURRENT_TIMESTAMP` | Waktu nomor diambil. Menentukan siapa dipanggil lebih dulu. |
| `called_at` | `TIMESTAMP`, `NULL`, bawaan `NULL` | Waktu antrean dipanggil. `NULL` berarti "belum terjadi". |
| `completed_at` | `TIMESTAMP`, `NULL`, bawaan `NULL` | Waktu antrean selesai. `NULL` berarti "belum terjadi". |

### Mengapa `queue_number` boleh `NULL`

Nomor antrean diturunkan dari `id`, tetapi `id` baru ditentukan MySQL **setelah** baris masuk. Karena itu `createQueue` bekerja dalam dua pernyataan:

1. `INSERT INTO queues (status) VALUES ('WAITING')`: baris masuk tanpa nomor.
2. `UPDATE queues SET queue_number = 'A00N' WHERE id = ...`: nomor diisi dari `insertId`.

`NULL` hanya hidup selama dua pernyataan itu. Cara lain, yaitu menghitung nomor sendiri dengan `SELECT MAX(id) + 1`, salah pada dua keadaan: dua permintaan bersamaan dapat menghitung angka yang sama, dan baris yang pernah dihapus membuat nomornya terpakai ulang.

`UNIQUE` tetap dipasang sebagai jaring pengaman. MySQL mengizinkan `NULL` berulang pada kolom `UNIQUE`; hanya nilai yang terisi yang diperiksa keunikannya.

### Mengapa `called_at` dan `completed_at` berisi `NULL`, bukan tanggal palsu

Antrean yang belum dipanggil memang tidak punya waktu dipanggil. Mengisinya dengan tanggal palsu seperti `1970-01-01` akan membuat laporan Week 14 menghitung kejadian yang tidak pernah terjadi. `DEFAULT NULL` ditulis eksplisit karena kolom `TIMESTAMP` pertama dalam sebuah tabel bisa mendapat `CURRENT_TIMESTAMP` otomatis dari MySQL bila dibiarkan.

## Index

```sql
KEY idx_queues_status_created (status, created_at)
```

Index ini melayani pertanyaan yang paling sering ditanyakan aplikasi: "antrean `WAITING` mana yang paling tua?"

```sql
SELECT * FROM queues WHERE status = 'WAITING' ORDER BY created_at ASC LIMIT 1
```

Urutan kolom mengikuti urutan pemakaian: disaring dulu menurut `status`, lalu diurutkan menurut `created_at`. Bila dibalik, index tidak terpakai.

Pada lima baris, index ini belum ada gunanya, karena MySQL membaca seluruh tabel lebih cepat daripada membuka index. Ia dipasang sekarang supaya alasannya terbaca bersama schema, dan pengukurannya dilakukan pada Week 14.

## Mengapa tanpa foreign key

PRD 28 menggambarkan `users` dan `queues` bersebelahan, dan menambahkan bahwa bila MVP tidak memerlukan kepemilikan antrean oleh user, modelnya boleh disederhanakan.

QueueApp memang tidak memerlukannya: pengunjung mengambil nomor **tanpa akun** (FR-02), dan itu inti kemudahannya. Menambahkan `queues.user_id` berarti menyimpan kolom yang selalu `NULL`, dan foreign key yang tidak pernah menunjuk ke mana-mana. Relasi baru berarti bila ada pertanyaan yang membutuhkannya; sampai pertanyaan itu muncul, kolomnya tidak dibuat.

## Data awal (`database/seed.sql`)

Dua petugas contoh:

| Nama | Email | Peran |
|---|---|---|
| Admin QueueApp | `admin@queueapp.test` | `ADMIN` |
| Petugas Loket | `petugas@queueapp.test` | `USER` |

Kata sandinya tersimpan sebagai hash bcrypt, bukan teks asli. Login belum dibangun pada Week 10.

Lima antrean, sama dengan data tiruan Week 09 agar response dapat dibandingkan langsung:

| Nomor | Status | Dibuat | Dipanggil | Selesai |
|---|---|---|---|---|
| A001 | COMPLETED | 08:02 | 08:05 | 08:11 |
| A002 | COMPLETED | 08:04 | 08:12 | 08:19 |
| A003 | CALLED | 08:07 | 08:20 | - |
| A004 | WAITING | 08:15 | - | - |
| A005 | WAITING | 08:21 | - | - |

Semuanya bertanggal 2026-09-04. Pada seed, jam ditulis sebagai `08:02` dan seterusnya, sehingga response API menampilkannya sebagai `2026-09-04T08:02:00.000Z`.

## Cara data masuk ke database

Folder `database/` dipasang ke `/docker-entrypoint-initdb.d` pada service `mysql` (hanya-baca). MySQL menjalankan semua berkas `.sql` di sana menurut urutan abjad, yaitu `schema.sql` lalu `seed.sql`, **hanya ketika volume datanya masih kosong**.

Akibatnya, mengubah `schema.sql` atau `seed.sql` tidak berpengaruh pada database yang sudah terlanjur dibuat. Untuk menerapkannya ulang:

```bash
# PERINGATAN: -v menghapus seluruh data MySQL development
docker compose down -v
docker compose up -d
```

Service `mysql` punya healthcheck (`mysqladmin ping`), dan service `server` memakai `depends_on` dengan `condition: service_healthy`. Server baru menyala setelah MySQL benar-benar siap menerima koneksi, bukan sekadar kontainernya berjalan.

## Koneksi dari server

`server/src/config/database.js` membuka **satu** koneksi dan menyediakan tiga fungsi:

- `connectDatabase()`: membuka koneksi lalu `ping` untuk memastikan kredensial diterima. Dipanggil di `server.js` **sebelum** port dibuka; bila gagal, server berhenti dengan pesan petunjuk.
- `getConnection()`: dipakai lapisan service. Sengaja melempar galat bila dipanggil sebelum `connectDatabase()`, karena itu berarti urutan penyalaan server yang salah.
- `closeDatabase()`: menutup koneksi dengan rapi. Fungsi ini tambahan di luar modul, karena `server.js` meng-import namanya.

Pengaturan penting:

- **`timezone: 'Z'`**: kolom waktu dibaca sebagai UTC, apa pun zona waktu komputer yang menjalankan kontainer. Tanpa ini, response bisa berbeda jam di komputer yang berbeda padahal isi databasenya sama. Hasilnya objek `Date` yang oleh `JSON.stringify` ditulis sebagai ISO 8601 (`2026-09-04T08:02:00.000Z`), bentuk yang sama dengan Week 09.
- **`allowPublicKeyRetrieval: true`**: tambahan di luar modul. MySQL 8 memakai metode login `caching_sha2_password`, dan `mysql2` versi baru menolak mengambil kunci publik RSA tanpa TLS (galat "Server requested authentication using caching_sha2_password..."). Untuk development, sambungan hanya lewat jaringan internal Docker antara kontainer `server` dan `mysql`, sehingga risikonya diterima. **Untuk produksi, gunakan TLS (opsi `ssl`)**, bukan opsi ini.

Nilai koneksi dibaca dari environment di `server/src/config/index.js`: `DB_HOST` (di Docker bernilai `mysql`, nama service, bukan `localhost`), `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`. Tiga yang terakhir wajib; bila kosong, server menolak menyala dengan pesan yang jelas.

## Query dan keamanan

Semua query ada di `server/src/services/queueService.js` dan memakai placeholder `?` melalui `db.execute`:

```javascript
db.execute('SELECT ... FROM queues WHERE status = ? ORDER BY created_at ASC', [status]);
```

Nilai dari luar dikirim sebagai parameter, tidak pernah dirangkai ke teks SQL, sehingga celah SQL injection tertutup tanpa pustaka tambahan.

Dua aturan turunannya:

- **Tanpa `SELECT *`.** Kolom disebut satu per satu lewat konstanta `KOLOM`, dengan `AS` yang memetakan `queue_number` menjadi `queueNumber` dan seterusnya. Dengan begitu response API ditentukan oleh kode, bukan oleh bentuk tabel, dan kolom baru yang sensitif tidak ikut terkirim diam-diam.
- **Nama kolom tidak bisa menjadi parameter.** Pada `updateQueueStatus`, nama kolom waktu (`called_at` atau `completed_at`) diambil dari daftar tetap `KOLOM_WAKTU` di kode, tidak pernah dari input pengguna. Status dan waktunya diisi dalam satu pernyataan memakai `NOW()` (jam database), supaya tidak ada celah antrean berstatus `CALLED` dengan `called_at` masih kosong.

Fungsi di service: `listQueues`, `findQueue`, `createQueue`, `updateQueueStatus`, `deleteQueue`. Pada Week 10 hanya `listQueues` yang dipanggil dari HTTP (`GET /api/queues`). Endpoint tulis dibuka pada minggu berikutnya.

## Memeriksa data

Melihat isi tabel langsung (dijalankan dari folder proyek).

PowerShell (variabel diisi di dalam kontainer, jadi tidak perlu mengetik kata sandi):

```powershell
"SELECT id, queue_number, status, created_at FROM queues ORDER BY created_at ASC;" | docker compose exec -T mysql sh -c 'mysql -t -u$MYSQL_USER -p$MYSQL_PASSWORD $MYSQL_DATABASE'
```

Bash, Git Bash, atau Linux/Mac (dengan `DB_USER`, `DB_PASSWORD`, `DB_NAME` terisi dari `.env`):

```bash
docker compose exec -T mysql mysql -u"$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" \
  -e "SELECT id, queue_number, status, created_at FROM queues ORDER BY created_at ASC;"
```

Membandingkan dengan API (di PowerShell pakai `curl.exe`, bukan `curl`):

```powershell
curl.exe -s http://localhost:3001/api/queues
```

Nomor dan status pada keluaran `curl` harus sama dengan hasil `SELECT`. Jam pada SQL mengikuti seed; API mengirimnya sebagai ISO UTC.

## Penanganan masalah

| Gejala | Sebab | Perbaikan |
|---|---|---|
| Schema atau seed tidak berubah setelah diedit | Init hanya berjalan pada volume kosong | `docker compose down -v` lalu `docker compose up -d` (menghapus data volume) |
| Server mati: tidak dapat terhubung ke database | MySQL belum `healthy`, atau `.env` salah | Tunggu healthcheck; periksa `DB_HOST` (harus `mysql`), `DB_USER`, `DB_PASSWORD` |
| Galat `caching_sha2_password ... RSA public key` | `mysql2` menolak mengambil kunci publik tanpa TLS | Pasang `allowPublicKeyRetrieval: true` di `database.js` (development saja) |
| `does not provide an export named 'closeDatabase'` | `database.js` belum mengekspor `closeDatabase` | Tambahkan fungsinya, lalu `docker compose restart server` |
| Response `{"data":{}}` | Controller belum `async`/`await`, sehingga `res.json` menerima Promise | Ubah `getQueues` menjadi `async` dan `await listQueues(...)` |
| Jam di API berbeda antar mesin | `timezone: 'Z'` belum dipasang | Terapkan opsi di `database.js` |
| Daftar antrean kosong padahal ada seed | Server menyambung ke database lain, atau volume baru tanpa seed | Pastikan volume diinisialisasi dari `database/` |
| `$DB_USER` kosong di PowerShell | PowerShell tidak membaca `.env` | Pakai perintah PowerShell di bagian "Memeriksa data" |