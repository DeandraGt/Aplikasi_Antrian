# CLAUDE.md — QueueApp

Panduan proyek untuk Claude dan siapa pun yang membuka repository ini. Baca bagian "Aturan kerja" sebelum mengubah apa pun.

## Ringkasan

QueueApp adalah aplikasi antrean yang dibangun bertahap lewat Modul Praktikum mata kuliah Web and Mobile Technology (BD323), Universitas Panca Bhakti Pontianak, selama 16 minggu. Setiap minggu memiliki cabang, commit, Pull Request, dan tag checkpoint sendiri.

**Status saat ini: Week 09 — Node.js + Express.**

- Web MVP (React) berjalan dari data peramban (`localStorage`).
- Server Express berjalan dengan data tiruan di memori. Basis data belum disambungkan.
- Web client belum memanggil server.

## Teknologi

- Docker Compose dengan tiga service: `mysql` (mysql:8.0), `server` (node:20-alpine), `web` (node:20-bookworm-slim).
- `web/`: React 19, React Router 7, Vite 8.
- `server/`: Node.js (ES Modules) dan Express 5.

## Struktur repository

```text
docker-compose.yml     tiga service
.env / .env.example    variabel environment (.env tidak boleh di-commit)
PRD.md                 kebutuhan produk
MILESTONE.md           pelacak kemajuan per minggu
docs/                  requirements, ui-flow, architecture, uts-checkpoint
server/src/
  config/              satu-satunya tempat membaca process.env
  routes/              memetakan alamat ke controller
  controllers/         membaca request, memanggil service, menyusun response
  services/            data dan aturan (saat ini data tiruan)
  middleware/          requestLogger, notFound, errorHandler, validateQueueQuery
  apiError.js          kelas galat dengan statusCode dan code
  app.js               merakit urutan middleware
  server.js            membuka port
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
docker compose ps                             # status service
docker compose logs -f server                 # log server
docker compose up -d --force-recreate server  # buat ulang setelah compose berubah
docker compose down                           # menghentikan semua service

cd web && npm run build                       # build produksi web
```

Belum ada test otomatis. Verifikasi API dilakukan dengan `curl` dari luar kontainer.

## API (Week 09)

- `GET /api/health` — status server.
- `GET /api/queues` — daftar antrean, urut `createdAt` dari yang terawal. Filter opsional `?status=WAITING|CALLED|COMPLETED`.

Bentuk response yang tetap:

- Sukses: `{ "data": ... }`
- Galat: `{ "error": { "code": "...", "message": "..." } }`
- Galat tak terduga: `500 INTERNAL_ERROR`. Kolom `detail` hanya ikut terkirim saat `NODE_ENV=development`.

## Aturan kerja

**Git**

- Satu cabang per minggu: `week/NN-topik` (contoh `week/09-express`). Jangan bekerja langsung di `main`.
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
- Validasi input dilakukan di server, bukan hanya di klien.
- Komentar di kode ditulis dalam bahasa Indonesia dan menjelaskan alasan, bukan sekadar apa yang dilakukan.

**Dokumentasi**

- Setiap minggu, perbarui `README.md` (bagian Perjalanan Pengembangan dan Status), `MILESTONE.md`, dan `docs/architecture.md`.
- Bedakan "implementasi selesai" dari "verifikasi selesai". Centang verifikasi hanya setelah hasilnya benar-benar dilihat.

## Domain

- Status antrean: `WAITING`, `CALLED`, `COMPLETED`.
- Nomor antrean berformat `A001`, `A002`, dan seterusnya.
- Hanya satu antrean berstatus `CALLED` pada satu waktu. Pemanggilan satu kali hanya memanggil satu antrean.
- Aturan pemanggilan: panggil antrean `WAITING` yang paling tua.

## Peta minggu berikutnya

- Week 10: sambungkan MySQL. Isi `listQueues` diganti satu query (`ORDER BY created_at ASC`); parameter dan hasilnya tetap.
- Week 11: endpoint POST (ambil, panggil berikutnya, selesaikan antrean). Isi fungsi di `web/src/api/queueApi.js` diganti `fetch()` tanpa mengubah nama, parameter, dan bentuk hasilnya.

## Jebakan yang pernah terjadi

- Container `server` tidak mau jalan: `package-lock.json` belum ada. `npm ci` membutuhkannya, jadi jalankan `npm install` di `server/` lalu commit lock-nya.
- `Cannot find module '/app/src/server.js'`: file harus di `server/src/`, bukan `server/`.
- Volume anonim `/app/node_modules` di `docker-compose.yml` jangan dihapus. Tanpa itu `node_modules` dari komputer menimpa hasil `npm ci` di kontainer.
- Di Windows PowerShell, pakai `curl.exe` (bukan `curl`) dan `npm.cmd` bila skrip diblokir.
- `Object.freeze` pada data tiruan hanya membekukan array luar. Objek antrean di dalamnya tetap bisa diubah, jadi jangan memutasi hasil `listQueues()`.
- Git di Windows dapat menampilkan peringatan LF/CRLF. Abaikan.