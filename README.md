# QueueApp

QueueApp adalah aplikasi antrean sederhana yang dikembangkan secara bertahap dalam praktikum Web and Mobile Technology. Aplikasi ini membantu pengunjung mengambil dan memantau nomor antrean serta membantu petugas mengelola proses pemanggilan dan penyelesaian antrean.

## Tujuan Proyek

Proyek ini dikembangkan untuk menerapkan proses pengembangan aplikasi secara bertahap, mulai dari identifikasi kebutuhan, perancangan antarmuka, pembuatan fitur, hingga migrasi frontend menggunakan React, Vite, dan React Router, pembangunan server HTTP dengan Node.js dan Express, penyimpanan data pada basis data MySQL, serta REST API yang dipakai bersama oleh web client.

## Fitur Utama

- Menampilkan daftar antrean dan status antrean.
- Mengambil nomor antrean baru.
- Melihat posisi dan status antrean.
- Memanggil antrean berikutnya melalui halaman petugas.
- Menyelesaikan antrean yang sedang dipanggil.
- Mencegah pemanggilan antrean berikutnya ketika masih ada antrean berstatus `CALLED`; aturan ini dijaga oleh server.
- Menampilkan keadaan memuat, galat, dan data kosong pada antarmuka.
- Menyimpan data antrean di MySQL dan menyajikannya lewat REST API, sehingga dua peramban melihat daftar yang sama.
- Menyimpan di peramban hanya nomor antrean milik pengunjung (`localStorage`).
- Menyediakan halaman pengunjung dan petugas melalui React Router.

> **Catatan:** Pada checkpoint Week 08, aplikasi masih berupa Web MVP berbasis frontend. Data antrean belum terhubung dengan REST API sungguhan maupun database terpusat. Formulir login juga belum menggunakan autentikasi sungguhan.

> **Catatan Week 09:** Server Express sudah berjalan di `server/` dengan dua endpoint baca (`GET /api/health` dan `GET /api/queues`), tetapi datanya masih tiruan di memori proses. Web client belum memanggil server ini dan tetap memakai `localStorage`. Basis data belum disambungkan.

> **Catatan Week 10:** Server Express sekarang membaca daftar antrean dari MySQL (tabel `queues`) lewat SQL berparameter, dan data bertahan di volume MySQL. Bentuk response sama dengan Week 09. Fungsi tulis (buat, ubah status, hapus) sudah ada di lapisan service, tetapi endpoint HTTP-nya belum dibuka. Web client belum memanggil server dan tetap memakai `localStorage`. Autentikasi petugas belum diterapkan.

> **Catatan Week 11:** API sekarang memiliki delapan endpoint, dan web client memanggilnya lewat `fetch`. Aturan memanggil dan menyelesaikan antrean dijaga server, bukan lagi halaman. Daftar antrean tidak lagi hidup di `localStorage`; peramban hanya mengingat nomor milik pengunjung. Login petugas masih berupa pemeriksaan bentuk di klien, dan penjagaan token belum dibangun. Kontrak API ada di `docs/api.md`.

> **Catatan Week 12:** QueueApp sekarang memiliki klien mobile berbasis React Native dan Expo di `mobile/`, dengan tiga layar untuk pengunjung (Antrean Saat Ini, Ambil Nomor, Nomor Saya) yang memanggil REST API yang sama dengan web. Aksi petugas tetap di web. Alamat API dibaca dari `EXPO_PUBLIC_API_URL`, dan `localhost` tidak boleh dipakai di HP. Catatan pengembang ada di `docs/mobile-dev.md`.

## Teknologi yang Digunakan

- **HTML:** menyusun struktur dokumen aplikasi.
- **CSS:** mengatur tampilan dan desain responsif.
- **JavaScript:** menangani logika dan interaksi aplikasi.
- **React:** membangun antarmuka berbasis komponen.
- **Vite:** menyediakan development server dan proses build frontend.
- **React Router:** mengelola navigasi antar halaman.
- **Node.js dan Express:** membangun server HTTP dengan lapisan route, controller, dan service, serta menyajikan REST API.
- **MySQL dan mysql2:** menyimpan data antrean dan petugas; `mysql2` adalah driver yang dipakai server dengan query berparameter dan connection pool.
- **cors:** mengizinkan asal web client memanggil API dari peramban.
- **fetch:** dipakai web client dan klien mobile untuk memanggil REST API.
- **localStorage:** menyimpan nomor antrean milik pengunjung pada peramban (web client).
- **React Native dan Expo:** membangun klien mobile untuk pengunjung; dijalankan lewat Expo Go atau emulator Android.
- **React Navigation (native-stack):** mengelola perpindahan antar layar pada klien mobile.
- **AsyncStorage:** menyimpan nomor antrean milik pengunjung pada perangkat (klien mobile).
- **Docker Compose:** menjalankan lingkungan pengembangan.
- **Git dan GitHub:** mengelola versi dan riwayat pengembangan proyek.

## Perjalanan Pengembangan

### Week 01 — Discovery & Environment

Menyiapkan repository, kebutuhan awal proyek, konfigurasi environment, dan layanan Docker Compose. Pada tahap ini, layanan MySQL, server placeholder, dan web placeholder digunakan untuk menyiapkan lingkungan pengembangan.

Checkpoint: `week-01`

### Week 02 — Requirements & Perancangan

Memperjelas kebutuhan aplikasi, pengguna, ruang lingkup, dan rancangan sistem sebagai dasar pengembangan fitur pada minggu berikutnya.

Checkpoint: `week-02` — ketersediaan tag perlu diverifikasi pada repository.

### Week 03 — UI/UX + HTML

Membuat struktur dasar halaman aplikasi untuk menampilkan antrean, mengambil nomor antrean, login petugas, dan dashboard petugas. Tahap ini berfokus pada struktur halaman dan alur penggunaan.

Checkpoint: `week-03`

### Week 04 — CSS & Responsive Design

Menambahkan stylesheet untuk memperbaiki tampilan, formulir, tabel antrean, serta responsivitas halaman pada berbagai ukuran layar. Pendekatan yang digunakan adalah mobile-first dengan CSS biasa.

Checkpoint: `week-04`

### Week 05 — JavaScript Foundation

Menambahkan interaksi pada aplikasi, termasuk pengambilan nomor, pemanggilan antrean, penyelesaian antrean, dan penyimpanan data menggunakan `localStorage`.

Checkpoint: `week-05`

### Week 06 — React + Vite

Memigrasikan frontend dari JavaScript biasa ke React menggunakan Vite. Logika antrean, penyimpanan, komponen, halaman, dan entry point ditata ke dalam folder `src`. Struktur aplikasi kemudian dikembangkan menggunakan komponen React.

Checkpoint: `week-06`

### Week 07 — React Integration & Routing

Mengintegrasikan React Router agar pengguna dapat berpindah halaman melalui navigasi sisi klien. Aplikasi menggunakan satu dokumen HTML utama dengan empat path utama:

- `/` — halaman utama.
- `/queue` — halaman pengambilan dan pemantauan antrean.
- `/admin/login` — halaman login petugas.
- `/admin/dashboard` — dashboard petugas.

Pengelolaan state antrean dipusatkan melalui `useQueue.js`. Lapisan `queueApi.js` menyediakan operasi data berbasis Promise, sedangkan `DataState.jsx` menangani keadaan memuat dan galat.

Pada tahap ini, data antrean masih dikelola secara lokal dan belum terhubung dengan REST API sungguhan maupun database terpusat.

Checkpoint: `week-07`

### Week 08 — UTS / Web MVP

Menyempurnakan checkpoint Web MVP dengan meninjau alur antrean, konsistensi antarmuka, penanganan galat, serta dokumentasi proyek.

Perbaikan utama pada tahap ini meliputi:

- Memastikan satu tindakan pemanggilan hanya memanggil satu antrean.
- Mencegah pemanggilan antrean baru ketika masih ada antrean berstatus `CALLED`.
- Memisahkan tindakan antrean dari proses penyegaran daftar agar kegagalan penyegaran tidak membuat tindakan yang sudah berhasil dilaporkan sebagai gagal.
- Menyesuaikan halaman dan navigasi dengan struktur React Router.
- Memperbarui dokumentasi alur antarmuka, arsitektur, dan checkpoint UTS.

Checkpoint Week 08 menjadi titik pemeriksaan Web MVP sebelum pengembangan dilanjutkan ke tahap berikutnya. Status akhir checkpoint dan tag akan dipastikan setelah pemeriksaan serta proses Git selesai.

### Week 09 — Node.js + Express

Membangun server HTTP sungguhan di `server/` menggantikan placeholder Node dari Week 01. Server disusun dalam lapisan route → controller → service, dilengkapi middleware pencatat permintaan, validasi query, penanganan alamat tidak dikenal, dan satu bentuk response galat untuk seluruh API.

Endpoint yang tersedia:

- `GET /api/health` — memeriksa bahwa server hidup.
- `GET /api/queues` — daftar antrean tiruan, dengan penyaringan opsional `?status=WAITING|CALLED|COMPLETED`.

Response sukses dibungkus dalam kunci `data`, sedangkan galat selalu berbentuk `{ "error": { "code", "message" } }`. Data antrean masih tiruan di memori proses dan basis data belum disambungkan. Web client belum memakai server ini.

Checkpoint: `week-09`

### Week 10 — MySQL Database

Menyambungkan server Express ke MySQL. Data antrean tidak lagi tiruan di memori, melainkan dibaca dari basis data yang bertahan setelah kontainer dimatikan.

Pekerjaan utama pada tahap ini:

- Membuat schema dua tabel di `database/schema.sql`: `users` (disiapkan untuk login petugas) dan `queues` (nomor antrean, status `ENUM`, serta kolom waktu dibuat, dipanggil, dan selesai), lengkap dengan index `status` + `created_at`.
- Mengisi data awal di `database/seed.sql`: dua petugas contoh dan lima antrean A001–A005, sama dengan data tiruan Week 09 agar response dapat dibandingkan langsung.
- Menambahkan satu koneksi MySQL di `server/src/config/database.js`, yang dibuka sebelum server membuka port.
- Mengganti isi `queueService.js` dengan SQL berparameter (`?`), sehingga nilai dari luar tidak pernah dirangkai ke teks SQL. Fungsi buat, ubah status, dan hapus antrean sudah tersedia di service untuk dipakai minggu berikutnya.
- Menjalankan schema dan seed otomatis dari `docker-compose.yml`, dengan healthcheck pada MySQL agar server baru menyala setelah database siap.
- Mendokumentasikan ERD dan penjelasan kolom di `docs/database.md`.

Endpoint yang tersedia tidak berubah (`GET /api/health` dan `GET /api/queues`); yang berubah hanya sumber datanya. Endpoint tulis HTTP belum dibuka.

Checkpoint: `week-10`

### Week 11 — REST API

Menyelesaikan permukaan REST antrean dan menyambungkan web client ke API. Daftar antrean tidak lagi hidup di `localStorage`: dua peramban melihat data yang sama dari MySQL.

Pekerjaan utama pada tahap ini:

- Mengganti satu koneksi MySQL dengan connection pool (maksimum 10 sambungan) di `server/src/config/database.js`, sehingga beberapa permintaan dapat dilayani bersamaan dan sambungan yang mati dapat diganti.
- Memindahkan aturan memanggil dan menyelesaikan antrean dari `web/src/queue.js` ke lapisan service (`callNext` dan `completeQueue`): tidak memanggil bila masih ada antrean `CALLED`, dan yang dipanggil adalah antrean `WAITING` tertua.
- Menambahkan `server/src/middleware/validateQueue.js` untuk memvalidasi query `status`, parameter `id`, dan body `status`.
- Mendaftarkan delapan endpoint REST di `queueRoutes.js` dengan kode status yang sesuai; `/next` didaftarkan sebelum `/:id`.
- Mengizinkan asal web client lewat CORS, dengan daftar asal dibaca dari `WEB_ORIGIN`, bukan dibuka untuk semua asal.
- Mengganti isi `web/src/api/queueApi.js` dengan `fetch`, tanpa mengubah nama fungsinya. `web/src/storage.js` kini hanya menyimpan nomor milik perangkat, dan `web/src/queue.js` tinggal fungsi baca.
- Memperbarui catatan footer kelima halaman dan menulis kontrak API di `docs/api.md`.

Endpoint yang tersedia:

- `GET /api/health` — memeriksa bahwa server hidup.
- `GET /api/queues` — daftar antrean, dengan penyaringan opsional `?status=`.
- `POST /api/queues` — mengambil nomor antrean baru (`201`).
- `GET /api/queues/:id` — satu antrean.
- `PATCH /api/queues/:id` — mengubah status satu antrean.
- `DELETE /api/queues/:id` — menghapus satu antrean.
- `POST /api/queues/next` — memanggil antrean `WAITING` tertua.
- `POST /api/queues/:id/complete` — menyelesaikan antrean yang dipanggil.

Login petugas masih berupa pemeriksaan bentuk di klien; penjagaan token belum dibangun.

Checkpoint: `week-11`

### Week 12 — React Native + Expo

Menambahkan klien mobile kedua yang memakai REST API yang sama dengan web. Klien ini hanya untuk pengunjung; memanggil dan menyelesaikan antrean tetap dilakukan petugas lewat web.

Pekerjaan utama pada tahap ini:

- Membuat proyek Expo di `mobile/` (Expo SDK 58, id aplikasi `com.upb.bd.queue`), dengan template kosong yang dibersihkan dari berkas bawaan yang tidak dipakai.
- Menambahkan `mobile/src/api/queueApi.js` yang membaca alamat API dari `EXPO_PUBLIC_API_URL`. Hanya dua fungsi yang dipakai: `ambilDaftarAntrean` dan `buatAntrean`.
- Menambahkan `mobile/src/queue.js` (fungsi baca, kembar dengan web), `mobile/src/storage.js` (AsyncStorage dengan kunci yang sama dengan web), dan `mobile/src/theme.js` (token tampilan).
- Memusatkan state di `mobile/src/useQueue.js` lewat penyedia konteks, sehingga ketiga layar menampilkan daftar yang sama.
- Menulis tiga komponen bersama (`TombolUtama`, `StatusBadge`, `DataState`) dan tiga layar pengunjung pada navigasi native-stack.
- Menegaskan bahwa CORS tidak berlaku untuk React Native: alamat mobile tidak perlu didaftarkan pada `WEB_ORIGIN`.
- Mencatat emulator, build native, dan galat yang ditemui di `docs/mobile-dev.md`.

Endpoint yang dipakai klien mobile:

- `GET /api/queues` — daftar antrean.
- `POST /api/queues` — mengambil nomor antrean baru.

Nomor milik pengunjung disimpan per perangkat: nomor yang diambil di HP tidak dikenal oleh peramban di komputer, dan sebaliknya, karena pengunjung tidak punya akun.

Checkpoint: `week-12`

## Menjalankan Proyek

### Prasyarat

Pastikan perangkat telah memiliki:

- Git.
- Docker Desktop.
- Docker Compose.

Untuk menjalankan frontend secara langsung di luar Docker, gunakan Node.js dan npm yang sesuai dengan kebutuhan proyek.

### Langkah Menjalankan

1. Clone repository dan masuk ke direktori proyek:

```bash
git clone https://github.com/ckevinland-beep/Aplikasi-Antrian.git
cd Aplikasi-Antrian
```

2. Salin `.env.example` menjadi `.env`. Mulai Week 10, server membutuhkan `DB_NAME`, `DB_USER`, dan `DB_PASSWORD`; server menolak menyala bila ketiganya kosong. Di Docker Compose, `DB_HOST` bernilai `mysql` (nama service), bukan `localhost`. Mulai Week 11, `.env` juga memuat `WEB_ORIGIN`, yaitu alamat web client yang diizinkan memanggil API (bawaannya `http://localhost:5173`). Pada Windows, file dapat disalin melalui File Explorer.

3. Jalankan layanan menggunakan Docker Compose:

```bash
docker compose up -d
docker compose ps
```

Pastikan service `mysql` berstatus `healthy`. Server menunggu sampai MySQL siap, jadi penyalaan pertama dapat memakan waktu beberapa detik.

Schema dan data awal dimuat otomatis dari folder `database/`, hanya ketika volume MySQL masih kosong. Bila volume sudah ada dari minggu sebelumnya, atau `schema.sql` / `seed.sql` diubah, buat ulang volumenya sekali (perintah ini menghapus seluruh data MySQL development):

```bash
docker compose down -v
docker compose up -d
```

Untuk melihat log layanan:

```bash
docker compose logs -f
```

Untuk menghentikan layanan:

```bash
docker compose down
```

Jangan memasukkan file `.env` ke repository karena dapat berisi konfigurasi lokal atau informasi sensitif.

### Alamat Demo

Setelah layanan web berjalan, buka alamat berikut:

- Halaman utama: http://localhost:5173/
- Halaman antrean: http://localhost:5173/queue
- Login petugas: http://localhost:5173/admin/login
- Dashboard petugas: http://localhost:5173/admin/dashboard

Server Express tersedia di http://localhost:3001:

- Kesehatan server: http://localhost:3001/api/health
- Daftar antrean dari MySQL: http://localhost:3001/api/queues
- Penyaringan status: http://localhost:3001/api/queues?status=WAITING
- Satu antrean: http://localhost:3001/api/queues/1

Endpoint tulis (`POST`, `PATCH`, `DELETE`) tidak dapat dibuka dari bilah alamat peramban. Uji dengan `curl`; contohnya ada di `docs/api.md`. Di Windows PowerShell, gunakan `curl.exe` (bukan `curl`).

> **Catatan:** Alamat di atas merupakan alamat lokal pengembangan. Keberhasilan akses bergantung pada layanan Docker atau development server yang sedang berjalan.

### Menjalankan Mobile Client

Klien mobile berjalan di luar Docker. Pastikan API sudah menyala (`docker compose up -d`, lalu http://localhost:3001/api/queues harus menjawab), kemudian:

```powershell
cd mobile
npm install
Copy-Item .env.example .env
```

Isi `EXPO_PUBLIC_API_URL` di `mobile/.env`:

- **HP sungguhan:** `http://<IPv4 komputer>:3001/api`. HP dan komputer harus satu Wi-Fi. IP komputer dicari dengan `ipconfig` (baris `IPv4 Address` pada adapter Wi-Fi). Jangan mengisi `localhost`, karena di HP alamat itu menunjuk ke HP itu sendiri.
- **Emulator Android:** `http://10.0.2.2:3001/api`.

Lalu jalankan:

```powershell
npx expo start -c
```

Pindai kode QR dengan Expo Go, atau tekan `a` untuk emulator Android. Setiap kali `.env` diubah, jalankan ulang dengan `-c`; tanpa itu alamat lama masih terpakai.

## Struktur Repository

Struktur utama proyek setelah pengembangan React, routing, server Express, basis data, REST API, dan klien mobile mencakup:

```text
Aplikasi-Antrian/
├── database/
│   ├── schema.sql
│   └── seed.sql
├── docs/
│   ├── api.md
│   ├── architecture.md
│   ├── database.md
│   ├── mobile-dev.md
│   ├── requirements.md
│   ├── ui-flow.md
│   └── uts-checkpoint.md
├── mobile/
│   ├── App.js
│   ├── app.json
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── src/
│       ├── api/
│       │   └── queueApi.js
│       ├── components/
│       ├── screens/
│       ├── queue.js
│       ├── storage.js
│       ├── theme.js
│       └── useQueue.js
├── server/
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── config/
│       │   ├── database.js
│       │   └── index.js
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       ├── services/
│       ├── apiError.js
│       ├── app.js
│       └── server.js
├── web/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── api/
│       │   └── queueApi.js
│       ├── components/
│       ├── pages/
│       ├── styles/
│       ├── App.jsx
│       ├── main.jsx
│       ├── queue.js
│       ├── storage.js
│       └── useQueue.js
├── .env.example
├── .gitignore
├── CLAUDE.md
├── docker-compose.yml
├── MILESTONE.md
├── PRD.md
└── README.md
```

Struktur tersebut merupakan gambaran file utama proyek. Isi folder dapat bertambah atau berubah sesuai implementasi dan modul praktikum.

## Pengelolaan Versi

Pengembangan dilakukan menggunakan Git dengan cabang kerja mingguan, pesan commit yang menjelaskan perubahan, dan Pull Request untuk menggabungkan pekerjaan ke `main`.

Checkpoint yang telah digunakan pada tahapan pengembangan meliputi `week-01`, `week-03`, `week-04`, `week-05`, `week-06`, `week-07`, dan `week-08-uts`. Ketersediaan tag `week-02` perlu diperiksa pada repository.

Checkpoint `week-09` ditetapkan setelah Pull Request Week 09 digabungkan ke `main`. Checkpoint `week-10` dan `week-11` ditetapkan dengan cara yang sama, yaitu setelah Pull Request minggu yang bersangkutan digabungkan. Checkpoint `week-12` ditetapkan dengan cara yang sama, yaitu setelah Pull Request Week 12 digabungkan ke `main`.

## Status Pengembangan

Pada Week 12, QueueApp memiliki Web MVP berbasis React, Vite, dan React Router serta klien mobile berbasis React Native dan Expo untuk pengunjung. Keduanya memanggil REST API di `server/`, yang memiliki delapan endpoint, memvalidasi masukan, dan menyimpan data antrean di MySQL yang bertahan di volume Docker. Aturan memanggil dan menyelesaikan antrean dijaga server, sehingga web dan mobile melihat daftar antrean yang sama.

Autentikasi petugas belum diterapkan secara sungguhan: login masih berupa pemeriksaan bentuk di klien, dan endpoint API belum dijaga token. Tabel `users` sudah berisi dua petugas contoh, tetapi belum dipakai oleh endpoint mana pun.

Pengembangan berikutnya akan mengikuti modul praktikum, dengan menjaga konsistensi implementasi, dokumentasi, dan pengelolaan versi proyek.