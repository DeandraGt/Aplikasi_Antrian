# CLAUDE.md — QueueApp

Panduan proyek untuk Claude dan siapa pun yang membuka repository ini. Baca bagian "Aturan kerja" sebelum mengubah apa pun.

## Ringkasan

QueueApp adalah aplikasi antrean yang dibangun bertahap lewat Modul Praktikum mata kuliah Web and Mobile Technology (BD323), Universitas Panca Bhakti Pontianak, selama 16 minggu. Setiap minggu memiliki cabang, commit, Pull Request, dan tag checkpoint sendiri.

**Status saat ini: Week 10 — MySQL Database.**

- Web MVP (React) berjalan dari data peramban (`localStorage`).
- Server Express membaca antrean dari MySQL lewat SQL berparameter. Data bertahan di volume `mysql_data`.
- Fungsi tulis (buat, ubah status, hapus) sudah ada di lapisan service, tetapi belum ada endpoint HTTP-nya.
- Web client belum memanggil server.

## Teknologi

- Docker Compose dengan tiga service: `mysql` (mysql:8.0), `server` (node:20-alpine), `web` (node:20-bookworm-slim).
- `web/`: React 19, React Router 7, Vite 8.
- `server/`: Node.js (ES Modules), Express 5, dan `mysql2` (driver MySQL).

## Struktur repository

```text
docker-compose.yml     tiga service; mysql punya healthcheck, server menunggu mysql healthy
.env / .env.example    variabel environment (.env tidak boleh di-commit)
PRD.md                 kebutuhan produk
MILESTONE.md           pelacak kemajuan per minggu
database/
  schema.sql           tabel users dan queues
  seed.sql             dua petugas contoh dan lima antrean A001–A005
docs/                  requirements, ui-flow, architecture, database, uts-checkpoint
server/src/
  config/              index.js = satu-satunya tempat membaca process.env
                       database.js = satu koneksi MySQL
  routes/              memetakan alamat ke controller
  controllers/         membaca request, memanggil service, menyusun response
  services/            SQL berparameter dan aturan antrean
  middleware/          requestLogger, notFound, errorHandler, validateQueueQuery
  apiError.js          kelas galat dengan statusCode dan code
  app.js               merakit urutan middleware
  server.js            menyambung ke MySQL, lalu membuka port
web/src/
  api/queueApi.js      satu-satunya pintu ke data antrean
  queue.js, storage.js logika antrean dan penyimpanan lokal
  pages/, components/  halaman dan komponen React
```

## Menjalankan

| Service | Alamat di komputer |
|---|---|
| web | http://localhost:5173 |
| server | http://localhost:3001 (di dalam kontainer: 3000) |
| mysql | localhost:3307 (di dalam kontainer: 3306) |

```bash
docker compose up -d                          # menyalakan semua service
docker compose ps                             # status service (mysql harus healthy)
docker compose logs -f server                 # log server
docker compose up -d --force-recreate server  # buat ulang setelah compose berubah
docker compose restart server                 # muat ulang server setelah kode berubah
docker compose down                           # menghentikan semua service
docker compose down -v                        # PERINGATAN: juga menghapus data MySQL

cd web && npm run build                       # build produksi web
```

Memeriksa isi tabel dari PowerShell (variabel diisi di dalam kontainer):

```powershell
"SELECT id, queue_number, status, created_at FROM queues ORDER BY created_at ASC;" | docker compose exec -T mysql sh -c 'mysql -t -u$MYSQL_USER -p$MYSQL_PASSWORD $MYSQL_DATABASE'
```

Belum ada test otomatis. Verifikasi API dilakukan dengan `curl` dari luar kontainer.

## API (Week 10)

- `GET /api/health` — status server.
- `GET /api/queues` — daftar antrean dari MySQL, urut `created_at` dari yang terawal. Filter opsional `?status=WAITING|CALLED|COMPLETED`.

Bentuk response yang tetap (sama dengan Week 09; yang berubah hanya sumber datanya):

- Sukses: `{ "data": ... }`. Kolom waktu berupa ISO 8601 UTC, misalnya `"2026-09-04T08:02:00.000Z"`, atau `null` bila belum terjadi.
- Galat: `{ "error": { "code": "...", "message": "..." } }`
- Galat tak terduga: `500 INTERNAL_ERROR`. Kolom `detail` hanya ikut terkirim saat `NODE_ENV=development`.

## Aturan kerja

**Git**

- Satu cabang per minggu: `week/NN-topik` (contoh `week/10-mysql`). Jangan bekerja langsung di `main`.
- Satu commit per langkah modul, memakai Conventional Commits: `feat`, `fix`, `docs`, `refactor`, `test`, `perf`, `security`, `chore`. Format: `awalan: kalimat pendek berhuruf kecil`. Dilarang `update`, `final`, `coba`.
- Urutan menutup minggu: push cabang, buka Pull Request, merge ke `main`, baru beri tag `week-NN`.
- Tag tidak pernah dipindahkan. Perbaikan menjadi commit baru pada minggu berjalan.
- Judul Pull Request: `Week NN — <judul>`. Isinya enam bagian: What, Why, How, Testing, Screenshot / Evidence, Learning Point.
- Jangan pernah meng-commit `.env`.

**Kode server**

- Urutan lapisan: route → controller → service. Controller tidak menyimpan data, service tidak tahu soal HTTP.
- `process.env` hanya dibaca di `server/src/config/index.js`.
- Semua galat yang disengaja memakai `ApiError(statusCode, code, message)`.
- Urutan middleware di `app.js` tidak boleh berubah: `express.json()`, `requestLogger`, route `/api`, `notFound`, `errorHandler`. `errorHandler` harus terakhir dan tepat empat parameter `(err, req, res, next)`.
- Server mendengarkan di `0.0.0.0`, bukan `localhost`, agar terjangkau dari luar kontainer.
- `server.js` memanggil `await connectDatabase()` sebelum `listen`. Bila gagal, server berhenti dengan `process.exit(1)`.
- Validasi input dilakukan di server, bukan hanya di klien.
- Komentar di kode ditulis dalam bahasa Indonesia dan menjelaskan alasan, bukan sekadar apa yang dilakukan.

**Basis data**

- Hanya satu koneksi MySQL, dibuat di `config/database.js`. Service memakainya lewat `getConnection()`.
- Nilai dari luar selalu masuk lewat placeholder `?` pada `db.execute`, tidak pernah dirangkai ke teks SQL.
- Nama kolom tidak bisa menjadi parameter. Bila nama kolom perlu dipilih secara dinamis, ambil dari daftar tetap di kode (contoh: `KOLOM_WAKTU`), bukan dari input.
- Jangan memakai `SELECT *`. Sebut kolomnya lewat konstanta `KOLOM`, dengan `AS` ke camelCase.
- Semua fungsi service yang menyentuh database bersifat `async`, dan pemanggilnya (controller) memakai `await`.
- Koneksi memakai `timezone: 'Z'` agar waktu selalu UTC.
- Mengubah `schema.sql` atau `seed.sql` tidak memengaruhi database yang sudah ada. Gunakan `docker compose down -v` (menghapus data development).

**Dokumentasi**

- Setiap minggu, perbarui `README.md` (bagian Perjalanan Pengembangan dan Status), `MILESTONE.md`, dan `docs/architecture.md`. Mulai Week 10, `docs/database.md` ikut dijaga bila schema berubah.
- Bedakan "implementasi selesai" dari "verifikasi selesai". Centang verifikasi hanya setelah hasilnya benar-benar dilihat.

## Domain

- Status antrean: `WAITING`, `CALLED`, `COMPLETED`.
- Nomor antrean berformat `A001`, `A002`, dan seterusnya. Nomor diturunkan dari `id` (`formatQueueNumber`): baris dimasukkan lebih dulu, `insertId` dibaca, lalu `queue_number` diisi. Kolom `queue_number` karena itu boleh `NULL` selama dua pernyataan SQL.
- `called_at` dan `completed_at` bernilai `NULL` bila kejadiannya belum terjadi. Jangan diisi tanggal palsu.
- Status dan kolom waktunya diubah dalam satu pernyataan `UPDATE` memakai `NOW()`.
- Hanya satu antrean berstatus `CALLED` pada satu waktu. Pemanggilan satu kali hanya memanggil satu antrean.
- Aturan pemanggilan: panggil antrean `WAITING` yang paling tua.
- Tabel `users` dan `queues` sengaja tanpa foreign key: pengunjung mengambil nomor tanpa akun.

## Peta minggu berikutnya

- Week 11: endpoint tulis HTTP (ambil nomor, panggil berikutnya, selesaikan antrean) memakai fungsi yang sudah ada di service. Isi fungsi di `web/src/api/queueApi.js` diganti `fetch()` tanpa mengubah nama, parameter, dan bentuk hasilnya.
- Week 13: login petugas. Kolom `users.password_hash` (bcrypt) mulai diisi dan diperiksa.
- Week 14: laporan, dan pengukuran index `idx_queues_status_created`.

## Jebakan yang pernah terjadi

- Container `server` tidak mau jalan: `package-lock.json` belum ada. `npm ci` membutuhkannya, jadi jalankan `npm install` di `server/` lalu commit lock-nya.
- `Cannot find module '/app/src/server.js'`: file harus di `server/src/`, bukan `server/`.
- Volume anonim `/app/node_modules` di `docker-compose.yml` jangan dihapus. Tanpa itu `node_modules` dari komputer menimpa hasil `npm ci` di kontainer.
- Di Windows PowerShell, pakai `curl.exe` (bukan `curl`) dan `npm.cmd` bila skrip diblokir.
- `Object.freeze` pada data tiruan hanya membekukan array luar. Objek antrean di dalamnya tetap bisa diubah, jadi jangan memutasi hasil `listQueues()`. (Berlaku sampai Week 09; sejak Week 10 data tiruan sudah tidak ada.)
- Git di Windows dapat menampilkan peringatan LF/CRLF. Abaikan.
- Schema atau seed tidak berubah setelah diedit: init hanya berjalan pada volume MySQL yang kosong. Pakai `docker compose down -v` (menghapus data development).
- `DB_HOST` harus `mysql` (nama service), bukan `localhost`. Di dalam kontainer, `localhost` berarti kontainer itu sendiri.
- `SyntaxError ... does not provide an export named 'closeDatabase'`: `server.js` meng-import `closeDatabase`, jadi `config/database.js` harus mengekspornya.
- Galat `caching_sha2_password ... RSA public key`: MySQL 8 memakai metode login itu dan `mysql2` versi baru menolak mengambil kunci publik tanpa TLS. Untuk development, pasang `allowPublicKeyRetrieval: true` di `createConnection`. Untuk produksi, pakai TLS.
- `GET /api/queues` menjawab `{"data":{}}`: controller belum `async`/`await`, sehingga `res.json` menerima Promise. Ubah `getQueues` menjadi `async` dan `await listQueues(...)`.
- Perintah `docker compose exec mysql mysql -u"$DB_USER" ...` dari modul tidak jalan di PowerShell karena `$DB_USER` kosong dan `\` bukan penyambung baris. Pakai perintah PowerShell di bagian "Menjalankan".
- Di Docker Desktop untuk Windows, `node --watch` kadang tidak menangkap perubahan berkas. Bila server masih memakai kode lama, jalankan `docker compose restart server`.