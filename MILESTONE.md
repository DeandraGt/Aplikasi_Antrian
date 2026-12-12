# QueueApp Milestone Tracker

Dokumen ini mencatat perkembangan QueueApp berdasarkan modul praktikum Minggu 01 sampai Minggu 11. Status setiap milestone disesuaikan dengan pekerjaan yang telah dilakukan dan hasil verifikasi yang tersedia.

## Week 01 — Discovery & Environment

### Status

- [x] Repository Git disiapkan.
- [x] File `.gitignore` dibuat.
- [x] File `.env.example` dibuat.
- [x] File `docker-compose.yml` dibuat.
- [x] Layanan MySQL dikonfigurasi.
- [x] Server placeholder disiapkan.
- [x] Web placeholder disiapkan.
- [x] `docs/requirements.md` dibuat.
- [x] `PRD.md` dibuat.
- [x] `MILESTONE.md` dibuat.
- [x] Lingkungan Docker Compose diuji.

### Verifikasi

- Web: `http://localhost:5173/`
- Server: `http://localhost:3001/`
- MySQL: port host `3307`

### Hasil

Lingkungan pengembangan awal berhasil dijalankan menggunakan Docker Compose.

## Week 02 — Requirements & Perancangan

### Status

- [ ] Kebutuhan aplikasi diperinci sesuai modul Minggu 02.
- [ ] User story dan kebutuhan fungsional diperiksa.
- [ ] Arsitektur sistem diperinci.
- [ ] Hasil pekerjaan dibandingkan dengan checkpoint modul.
- [ ] Tag `week-02` diverifikasi.

### Verifikasi

Periksa `docs/requirements.md`, `PRD.md`, serta berkas perancangan yang diwajibkan modul Minggu 02.

### Hasil

Bagian ini perlu diperbarui berdasarkan berkas dan checkpoint Week 02 yang benar-benar tersedia di repository.

## Week 03 — UI/UX + HTML

### Status

- [x] Struktur halaman antrean dibuat.
- [x] Halaman pengambilan nomor dibuat.
- [x] Halaman login petugas dibuat.
- [x] Dashboard petugas dibuat.
- [x] Alur pengguna pengunjung dan petugas dirancang.
- [x] Struktur HTML dasar disiapkan.
- [x] Hasil pekerjaan disimpan dalam Git.

### Berkas Utama

- `web/index.html`
- `web/take-queue.html`
- `web/admin-login.html`
- `web/admin-dashboard.html`
- `docs/ui-flow.md`

### Hasil

Empat halaman dasar aplikasi tersedia untuk dilanjutkan ke tahap styling.

## Week 04 — CSS & Responsive Design

### Status

- [x] Stylesheet utama dibuat.
- [x] Tampilan halaman pengunjung diperbaiki.
- [x] Tampilan formulir login diperbaiki.
- [x] Tampilan dashboard petugas diperbaiki.
- [x] Layout responsif diterapkan.
- [x] Tampilan diuji pada ukuran layar yang berbeda.
- [x] Perubahan disimpan dan digabungkan melalui Pull Request.

### Berkas Utama

- `web/src/styles/style.css`
- `web/src/pages/`
- `web/src/components/`
- `docs/ui-flow.md`

### Hasil

Halaman aplikasi memiliki styling dan layout responsif sebagai dasar penambahan interaksi.

## Week 05 — JavaScript Foundation

### Status

- [x] Logika antrean dibuat.
- [x] Pengambilan nomor antrean diterapkan.
- [x] Pemanggilan antrean diterapkan.
- [x] Penyelesaian antrean diterapkan.
- [x] Data antrean disimpan di `localStorage`.
- [x] Halaman pengunjung dan petugas dihubungkan dengan logika JavaScript.
- [x] Alur antrean dasar diuji.
- [x] Perubahan disimpan melalui Git dan Pull Request.

### Berkas Utama

- `web/js/queue.js`
- `web/js/format.js`
- `web/js/home.js`
- `web/js/take-queue.js`
- `web/js/admin-login.js`
- `web/js/admin-dashboard.js`

### Hasil

Prototipe antrean interaktif dapat digunakan dan data antrean dapat bertahan setelah halaman dimuat ulang melalui `localStorage`.

## Week 06 — React + Vite

### Status

- [x] React dan Vite dikonfigurasi.
- [x] Dependency dan `package-lock.json` dibuat.
- [x] Logika antrean dipisahkan ke `src/queue.js`.
- [x] Penyimpanan data dipisahkan ke `src/storage.js`.
- [x] Hook antrean disiapkan di `src/useQueue.js`.
- [x] Komponen dan halaman React dibuat.
- [x] Stylesheet dipindahkan ke `src/styles/style.css`.
- [x] Entry point React disiapkan.
- [x] Konfigurasi Docker Compose diperbarui untuk Vite.
- [x] Build produksi berhasil pada tahap Week 06.
- [x] Halaman dan alur antrean dasar diuji melalui Docker.
- [x] Struktur frontend dikembangkan lebih lanjut pada Week 07 menggunakan React Router.

### Berkas Utama

- `web/package.json`
- `web/package-lock.json`
- `web/vite.config.js`
- `web/src/`
- `web/index.html`
- `docker-compose.yml`

### Verifikasi

- [x] `npm.cmd run build` berhasil pada tahap Week 06.
- [x] Halaman dan alur antrean dasar diuji pada tahap Week 06.

### Hasil

Frontend QueueApp telah dimigrasikan ke React dan Vite. Pada tahap Week 06, aplikasi menggunakan beberapa entry HTML. Struktur tersebut kemudian dikembangkan pada Week 07 menjadi satu `index.html` dengan React Router.

## Week 07 — React Integration & Routing

### Status Implementasi

- [x] React Router ditambahkan sebagai dependency.
- [x] Aplikasi menggunakan satu dokumen HTML sebagai entry point.
- [x] Routing sisi klien disiapkan untuk halaman utama.
- [x] Routing halaman pengambilan nomor antrean disiapkan.
- [x] Routing halaman login petugas disiapkan.
- [x] Routing dashboard petugas disiapkan.
- [x] Halaman Not Found disiapkan untuk alamat yang tidak terdaftar.
- [x] Pengelolaan state antrean dipusatkan melalui `App.jsx` dan `useQueue.js`.
- [x] Lapisan data berbasis Promise disiapkan melalui `queueApi.js`.
- [x] Komponen loading dan error disiapkan melalui `DataState.jsx`.

### Berkas Utama

- `web/index.html`
- `web/vite.config.js`
- `web/src/main.jsx`
- `web/src/App.jsx`
- `web/src/useQueue.js`
- `web/src/api/queueApi.js`
- `web/src/components/`
- `web/src/pages/`
- `web/src/styles/style.css`
- `docker-compose.yml`

### Verifikasi Lanjutan

- [x] Path routing diperiksa melalui browser.
- [x] Navigasi antar halaman diperiksa.
- [x] Keadaan loading dan error diperiksa.
- [x] Pengambilan, pemanggilan, dan penyelesaian antrean diperiksa.
- [x] Data antrean diperiksa setelah halaman dimuat ulang.

### Hasil

QueueApp menggunakan React Router untuk mengelola perpindahan halaman melalui satu dokumen HTML. Pengelolaan state antrean dipusatkan di React, sedangkan lapisan data menggunakan Promise untuk mengelola operasi data. Data masih dikelola secara lokal dan belum menggunakan API server sungguhan maupun database terpusat.

## Week 08 — UTS / Web MVP

### Status Implementasi

- [x] Perbaikan aturan pemanggilan antrean diterapkan pada logika antrean.
- [x] Satu tindakan pemanggilan hanya memanggil satu antrean.
- [x] Antarmuka petugas disesuaikan agar pemanggilan berikutnya tidak tersedia ketika masih ada antrean berstatus `CALLED`.
- [x] Penanganan penyegaran data diperbaiki agar kegagalan mengambil daftar terbaru tidak otomatis membuat tindakan sebelumnya dilaporkan gagal.
- [x] Versi aplikasi frontend diperbarui menjadi `0.8.0`.
- [x] Dokumentasi alur antarmuka diperbarui.
- [x] Dokumentasi arsitektur diperbarui.
- [x] README diperbarui.
- [x] Milestone tracker diperbarui.

### Verifikasi Pengujian

- [x] Pengunjung dapat membuka halaman utama dan halaman antrean.
- [x] Nomor antrean dapat diambil dan statusnya dapat dilihat.
- [x] Formulir login memeriksa kelengkapan isian.
- [x] Formulir login menolak format email yang tidak valid.
- [x] Formulir login dengan isian yang valid dapat melanjutkan ke dashboard; autentikasi sungguhan belum diterapkan.
- [x] Petugas dapat memanggil antrean berikutnya.
- [x] Pemanggilan berikutnya dinonaktifkan ketika antrean masih berstatus `CALLED`.
- [x] Antrean dapat diselesaikan.
- [x] Navigasi kembali dan halaman Not Found diperiksa.
- [x] Data antrean tetap tersedia setelah halaman dimuat ulang.
- [x] Simulasi kegagalan pemuatan data menampilkan pesan galat dan tombol coba lagi.
- [x] Flag simulasi kegagalan dikembalikan ke `false` setelah pengujian.

### Fokus Pemeriksaan

- Aturan FR-06: pemanggilan antrean berikutnya tidak boleh dilakukan selama masih ada antrean yang berstatus dipanggil.
- Satu tindakan pemanggilan hanya boleh mengubah satu antrean.
- Kegagalan penyegaran daftar tidak boleh mengubah hasil tindakan sebelumnya yang sudah berhasil.
- Navigasi, keadaan loading, galat, dan data antrean diperiksa melalui skenario demo.
- Data antrean masih disimpan pada `localStorage` di browser.

### Verifikasi Akhir yang Belum Dilakukan

- [ ] Build produksi diperiksa kembali setelah seluruh perubahan dokumentasi.
- [ ] Status Git dan perubahan file diperiksa.
- [ ] Riwayat commit Week 08 diperiksa.
- [ ] Tag `week-08` diverifikasi setelah proses Git selesai.
- [ ] Checkpoint akhir dipastikan sesuai dengan hasil verifikasi repository.

### Hasil

Pengujian demo Week 08 telah diselesaikan. Implementasi Web MVP dan dokumentasi telah diperbarui. Pemeriksaan build produksi dan verifikasi akhir Git masih perlu dilakukan sebelum checkpoint Week 08 dinyatakan selesai sepenuhnya.

## Week 09 — Node.js + Express

### Status Implementasi

- [x] Placeholder server Minggu 01 diganti aplikasi Express.
- [x] `server/package.json` dibuat dengan dependency Express dan skrip `start` / `dev`.
- [x] Bentuk galat `ApiError` dan pembacaan environment (`config/`) dibuat.
- [x] Middleware pencatat permintaan, `notFound`, dan `errorHandler` dibuat.
- [x] Endpoint `GET /api/health` dibuat.
- [x] Data antrean tiruan dan fungsi `listQueues` dibuat pada lapisan service.
- [x] Validasi query `?status=` dibuat.
- [x] Endpoint `GET /api/queues` dibuat dengan lapisan route → controller → service.
- [x] Service `server` pada `docker-compose.yml` menjalankan `npm run dev`.

### Berkas Utama

- `server/package.json`
- `server/src/app.js`
- `server/src/server.js`
- `server/src/apiError.js`
- `server/src/config/`
- `server/src/middleware/`
- `server/src/routes/`
- `server/src/controllers/`
- `server/src/services/queueService.js`
- `docker-compose.yml`

### Verifikasi

- [ ] `docker compose ps` menunjukkan service `server` berstatus `Up` dan menjalankan Express.
- [ ] `GET /api/health` menjawab JSON dengan `data.status` bernilai `ok`.
- [ ] `GET /api/queues` mengembalikan lima antrean tiruan A001–A005.
- [ ] `GET /api/queues?status=WAITING` hanya mengembalikan A004 dan A005.
- [ ] `GET /api/queues?status=FOO` mengembalikan 400 dengan `error.code` `INVALID_STATUS`.
- [ ] Alamat yang tidak dikenal mengembalikan 404 dengan `error.code` `ROUTE_NOT_FOUND`.
- [ ] Log kontainer mencatat baris `GET /api/… → 200` setelah `curl`.
- [ ] Tag `week-09` dibuat setelah Pull Request digabungkan.

### Hasil

Server Express berdiri sendiri dengan dua endpoint baca dan format galat yang seragam. Data antrean masih tiruan di memori proses. Basis data belum disambungkan dan web client belum memanggil server ini.

## Week 10 — MySQL Database

### Status Implementasi

- [x] `database/schema.sql` dibuat: tabel `users` dan `queues`, `ENUM` status, `UNIQUE` pada nomor antrean, dan index `status + created_at`.
- [x] `database/seed.sql` dibuat: dua petugas contoh dan lima antrean A001–A005.
- [x] Driver `mysql2` dipasang di `server/`.
- [x] `server/src/config/database.js` dibuat: satu koneksi (`connectDatabase`, `getConnection`, `closeDatabase`) dengan `timezone: 'Z'`.
- [x] `server/src/config/index.js` membaca kelompok database dari environment.
- [x] `queueService.js` memakai SQL berparameter; data tiruan dihapus.
- [x] Fungsi buat, ubah status, dan hapus antrean tersedia di service (belum ada endpoint HTTP-nya).
- [x] `queueController.js` memakai `async` / `await`.
- [x] `server.js` menyambung ke MySQL sebelum membuka port.
- [x] `docker-compose.yml`: folder `database/` dimuat saat init, `healthcheck` pada `mysql`, dan `server` menunggu `mysql` berstatus healthy.
- [x] `docs/database.md` dibuat (ERD dan penjelasan kolom).
- [x] Dua penyesuaian di luar modul: `closeDatabase` diekspor (di-import `server.js`) dan `allowPublicKeyRetrieval: true` untuk login `caching_sha2_password` di development.

### Berkas Utama

- `database/schema.sql`
- `database/seed.sql`
- `server/package.json`
- `server/src/config/database.js`
- `server/src/config/index.js`
- `server/src/services/queueService.js`
- `server/src/controllers/queueController.js`
- `server/src/server.js`
- `docker-compose.yml`
- `docs/database.md`

### Verifikasi

- [x] `docker compose ps` menunjukkan service `mysql` berstatus `healthy` dan `server` berjalan.
- [x] `GET /api/queues` mengembalikan lima antrean A001–A005 dari MySQL.
- [x] Hasil `curl` cocok dengan hasil `SELECT` di MySQL.
- [ ] `GET /api/queues?status=WAITING` hanya mengembalikan A004 dan A005.
- [ ] Log server memuat baris `terhubung ke MySQL` sebelum `API berjalan`.
- [ ] Data tetap ada setelah `docker compose restart server` (A004 masih muncul).
- [ ] `queueService.js` tidak memuat `MOCK_QUEUES`; nilai dari luar masuk lewat `?`.
- [ ] `POST /api/queues` belum ada di routes (baru service).
- [ ] Hasil dibandingkan dengan `referensi/week-10`.
- [ ] Tag `week-10` dibuat setelah Pull Request digabungkan.

### Hasil

Server Express membaca antrean dari MySQL lewat SQL berparameter. Bentuk response sama dengan Week 09; yang berubah hanya sumber datanya. Data disimpan di volume MySQL. Fungsi tulis sudah ada di lapisan service dan endpoint HTTP-nya menyusul pada minggu berikutnya. Web client belum memanggil server dan masih memakai `localStorage`.

## Week 11 — REST API

### Status Implementasi

- [x] Koneksi tunggal diganti connection pool (`createPool`, maksimum 10 sambungan) di `server/src/config/database.js`.
- [x] Service memiliki aturan memanggil dan menyelesaikan antrean (`callNext`, `completeQueue`): tidak memanggil bila masih ada antrean `CALLED`, dan yang dipanggil adalah antrean `WAITING` tertua.
- [x] `server/src/middleware/validateQueue.js` dibuat: validasi query `status`, parameter `id`, dan body `status`.
- [x] `queueRoutes.js` dan `queueController.js` menyediakan delapan endpoint REST, dengan `/next` didaftarkan sebelum `/:id`.
- [x] Paket `cors` dipasang dan `server/src/app.js` mengizinkan asal web client dari `WEB_ORIGIN`.
- [x] `WEB_ORIGIN` ditambahkan ke `.env.example` dan diteruskan ke service `server` di `docker-compose.yml`. Sempat terpasang di service `mysql`, lalu diperbaiki dalam commit tersendiri.
- [x] `web/src/api/queueApi.js` memanggil API lewat `fetch`, dengan nama fungsi yang sama seperti sebelumnya.
- [x] Daftar antrean dihapus dari `web/src/storage.js`; yang tersisa hanya nomor milik perangkat.
- [x] `web/src/queue.js` menyusut menjadi fungsi baca saja; aturan antrean pindah ke server.
- [x] Catatan footer kelima halaman diperbarui menjadi Minggu 11.
- [x] `docs/api.md` dibuat: kontrak API, kode galat, dan contoh.
- [x] README, `CLAUDE.md`, `MILESTONE.md`, dan `docs/architecture.md` diperbarui.

### Berkas Utama

- `server/package.json`
- `server/src/config/database.js`
- `server/src/config/index.js`
- `server/src/app.js`
- `server/src/services/queueService.js`
- `server/src/middleware/validateQueue.js`
- `server/src/routes/queueRoutes.js`
- `server/src/controllers/queueController.js`
- `.env.example`
- `docker-compose.yml`
- `web/src/api/queueApi.js`
- `web/src/storage.js`
- `web/src/queue.js`
- `web/src/pages/`
- `docs/api.md`

### Verifikasi

- [x] `docker compose ps` menunjukkan `mysql` berstatus `healthy`, serta `server` dan `web` berstatus `Up`.
- [x] Log server memuat `terhubung ke MySQL ... (pool, maksimum 10 koneksi)` sebelum `API berjalan`.
- [x] `GET /api/queues` mengembalikan antrean dari MySQL.
- [x] `POST /api/queues` mengembalikan `201`.
- [x] `GET /api/queues/abc` mengembalikan `400 INVALID_ID`.
- [x] `GET /api/queues?status=FOO` mengembalikan `400 INVALID_STATUS`.
- [x] `GET /api/queues/9999` mengembalikan `404 QUEUE_NOT_FOUND`.
- [x] Asal `http://localhost:5173` menerima header `Access-Control-Allow-Origin`, sedangkan asal lain tidak.
- [x] Nilai `WEB_ORIGIN` terbaca di dalam kontainer `server`.
- [x] `queueApi.js` memakai `fetch` dan `app.js` memakai `cors`.
- [x] Catatan footer kelima halaman menyebut Minggu 11.
- [x] Halaman web menampilkan daftar antrean dari API.
- [ ] Dua peramban (atau satu jendela penyamaran) menampilkan daftar antrean yang sama.
- [ ] Setelah Panggil, tombol berikutnya menolak sampai Selesaikan, dengan pesan dari API.
- [ ] `POST /api/queues/next` dan `POST /api/queues/:id/complete` diuji dengan `curl`.
- [ ] Hasil dibandingkan dengan `referensi/week-11`.
- [ ] Tag `week-11` dibuat setelah Pull Request digabungkan.

### Hasil

Server Express memiliki delapan endpoint REST dengan validasi masukan, kode status yang sesuai, dan connection pool. Aturan memanggil dan menyelesaikan antrean hidup di satu tempat, yaitu service server. Web client memanggil API lewat `fetch`, dan daftar antrean tidak lagi disimpan di `localStorage`; peramban hanya mengingat nomor milik pengunjung. Login petugas masih berupa pemeriksaan bentuk di klien, dan penjagaan token belum dibangun.

## Ringkasan Week 01–11

| Minggu | Materi | Status |
|---|---|---|
| Week 01 | Discovery & Environment | Selesai pada tahap awal |
| Week 02 | Requirements & Perancangan | Perlu verifikasi |
| Week 03 | UI/UX + HTML | Selesai pada tahap awal |
| Week 04 | CSS & Responsive Design | Selesai pada tahap awal |
| Week 05 | JavaScript Foundation | Selesai pada tahap awal |
| Week 06 | React + Vite | Implementasi selesai; build dan pengujian pernah dilakukan |
| Week 07 | React Integration & Routing | Implementasi dan pengujian demo selesai |
| Week 08 | UTS / Web MVP | Implementasi, dokumentasi, dan pengujian demo selesai; verifikasi akhir Git masih menunggu |
| Week 09 | Node.js + Express | Implementasi selesai; verifikasi melalui Docker dan tag `week-09` menunggu |
| Week 10 | MySQL Database | Implementasi selesai; `curl` dan `SELECT` sudah dicocokkan; verifikasi lanjutan dan tag `week-10` menunggu |
| Week 11 | REST API | Implementasi selesai; verifikasi `curl` dan CORS sudah dilihat; uji dua peramban, uji tombol Panggil, perbandingan referensi, dan tag `week-11` menunggu |

## Catatan

Checklist implementasi, pengujian, dan verifikasi Git dibedakan agar dokumentasi tidak menyatakan checkpoint selesai sebelum seluruh pemeriksaan akhir dilakukan.

Week 02 dan keberadaan tag `week-02` perlu diperiksa pada repository. Build produksi setelah perubahan Week 08 juga perlu dijalankan kembali.

Pada Week 08, QueueApp masih merupakan Web MVP berbasis frontend. Data antrean belum terhubung dengan API backend maupun database terpusat. Formulir login petugas belum menerapkan autentikasi sungguhan.

Status akhir Week 08 dan keberadaan tag checkpoint hanya dinyatakan selesai setelah benar-benar diverifikasi.

Pada Week 09, QueueApp memiliki server Express dengan data tiruan. Web client masih memakai `localStorage` dan belum terhubung ke server. Verifikasi Week 09 hanya dinyatakan selesai setelah `curl` ke setiap endpoint dijalankan dari luar kontainer.

Pada Week 10, server Express membaca data dari MySQL. Web client tetap memakai `localStorage` dan belum memanggil server. Autentikasi petugas belum diterapkan; tabel `users` baru disiapkan. Item verifikasi Week 10 yang belum dicentang hanya boleh dicentang setelah hasilnya benar-benar dilihat.

Pada Week 11, QueueApp memiliki delapan endpoint REST dan web client yang memanggilnya lewat `fetch`. Daftar antrean tidak lagi disimpan di `localStorage`. Autentikasi petugas belum diterapkan: login masih pemeriksaan bentuk di klien dan endpoint API belum dijaga token. Item verifikasi Week 11 yang belum dicentang hanya boleh dicentang setelah hasilnya benar-benar dilihat.