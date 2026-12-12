# QueueApp — Architecture Documentation

## 1. Gambaran Umum

QueueApp adalah aplikasi antrean sederhana yang dikembangkan sebagai proyek praktikum mata kuliah Web and Mobile Technology. Aplikasi ini membantu pengunjung mengambil nomor antrean dan melihat status antrean, sedangkan petugas dapat memantau, memanggil, dan menyelesaikan antrean.

Pengembangan QueueApp dilakukan secara bertahap. Minggu 01 berfokus pada persiapan lingkungan, kemudian dilanjutkan dengan perancangan kebutuhan, struktur HTML, CSS responsif, JavaScript, React + Vite, integrasi React Router, penyempurnaan Web MVP pada Minggu 08, pembangunan server HTTP dengan Node.js dan Express pada Minggu 09, penyambungan server ke basis data MySQL pada Minggu 10, serta penyelesaian REST API dan penyambungan web client ke API pada Minggu 11.

Pada checkpoint Week 08, aplikasi masih menggunakan penyimpanan lokal di sisi klien. Pada Week 09, server Express mulai berjalan dengan data tiruan di memori proses. Pada Week 10, server membaca antrean dari MySQL. Web client belum memanggil server dan tetap memakai penyimpanan lokal. Pada Week 11, web client memanggil API server, dan daftar antrean tidak lagi hidup di penyimpanan lokal.

## 2. Tujuan Sistem

QueueApp dikembangkan untuk:

1. Memudahkan pengunjung mengambil nomor antrean.
2. Menampilkan status antrean yang sedang dipanggil dan masih menunggu.
3. Membantu petugas mengelola antrean melalui dashboard.
4. Menyediakan antarmuka yang dapat digunakan pada berbagai ukuran layar.
5. Menerapkan pengembangan aplikasi secara bertahap dengan struktur kode yang terorganisasi.

## 3. Peran Pengguna

### 3.1 Pengunjung

Pengunjung dapat:

- Melihat antrean yang sedang dipanggil.
- Melihat daftar antrean yang menunggu.
- Mengambil nomor antrean baru.
- Melihat status nomor antrean yang diambil.

### 3.2 Petugas

Petugas dapat:

- Membuka halaman login.
- Mengakses dashboard melalui simulasi login.
- Melihat ringkasan dan daftar antrean.
- Memanggil antrean berikutnya sesuai urutan.
- Menyelesaikan antrean yang sedang dipanggil.

Login pada tahap ini masih berupa simulasi dan belum menggunakan autentikasi sungguhan.

## 4. Perkembangan Arsitektur Minggu 01–11

### Minggu 01 — Discovery & Environment

Tahap pertama berfokus pada persiapan lingkungan pengembangan. Docker Compose digunakan untuk menjalankan tiga layanan utama:

- **Web:** menyediakan antarmuka aplikasi.
- **Server:** disiapkan sebagai layanan backend.
- **MySQL:** disiapkan sebagai layanan basis data.

Pada tahap awal, aplikasi masih berupa placeholder. Tujuannya adalah memastikan lingkungan pengembangan berjalan sebelum fitur aplikasi dibangun.

### Minggu 02 — Requirements & System Design

Tahap ini berfokus pada pendefinisian masalah, kebutuhan pengguna, ruang lingkup aplikasi, dan rancangan awal sistem.

Dokumentasi kebutuhan menjadi dasar untuk menentukan fitur, peran pengguna, batas MVP, serta fitur yang belum dikerjakan pada tahap awal.

### Minggu 03 — UI/UX & HTML

Struktur antarmuka dibuat menggunakan HTML semantik dengan empat halaman awal:

- `index.html` — Antrean Saat Ini.
- `take-queue.html` — Ambil Nomor Antrean.
- `admin-login.html` — Login Petugas.
- `admin-dashboard.html` — Dashboard Petugas.

Tahap ini berfokus pada struktur konten, label formulir, tabel, navigasi, dan aksesibilitas dasar.

### Minggu 04 — CSS & Responsive Design

CSS ditambahkan untuk membentuk tampilan aplikasi yang lebih teratur dan responsif.

Pendekatan mobile-first digunakan agar antarmuka dapat digunakan pada layar kecil maupun besar. Komponen seperti formulir, tombol, navigasi, dan tabel disesuaikan agar lebih mudah digunakan.

### Minggu 05 — JavaScript

JavaScript ditambahkan untuk menangani perilaku interaktif aplikasi, termasuk pengambilan nomor, perubahan status antrean, validasi formulir, dan interaksi dashboard.

Logika antrean dipisahkan dari kode tampilan agar aturan bisnis dapat digunakan kembali dan lebih mudah dirawat.

### Minggu 06 — React + Vite

Antarmuka mulai diintegrasikan menggunakan React dan Vite. Komponen dan halaman disusun menjadi bagian-bagian yang lebih mudah digunakan kembali.

Pengelolaan data antrean menggunakan fungsi dan hook agar perubahan data dapat ditampilkan kembali pada antarmuka.

### Minggu 07 — React Integration & Routing

Aplikasi menggunakan satu dokumen HTML dan React Router untuk berpindah halaman tanpa memuat ulang seluruh dokumen.

`App.jsx` menjadi pemilik utama state antrean melalui `useQueue.js`. Lapisan data pada `api/queueApi.js` menyediakan operasi berbasis Promise, sedangkan `DataState.jsx` menangani keadaan memuat dan galat.

Lapisan tersebut masih menggunakan penyimpanan lokal dan belum memanggil REST API sungguhan.

### Minggu 08 — UTS / Web MVP Checkpoint

Checkpoint Week 08 menyempurnakan alur utama Web MVP dan aturan pemanggilan antrean.

Pemanggilan antrean berikutnya tidak boleh otomatis menyelesaikan antrean yang sedang berstatus `CALLED`. Petugas harus menyelesaikan antrean tersebut terlebih dahulu sebelum memanggil antrean berikutnya.

Penanganan aksi juga dipisahkan dari proses penyegaran daftar agar kegagalan penyegaran tidak membuat aksi yang telah berhasil dilaporkan sebagai gagal.

### Minggu 09 — Node.js + Express

Placeholder server dari Minggu 01 diganti aplikasi Express di `server/`. Server disusun dalam tiga lapisan dengan tanggung jawab yang terpisah:

- **Route:** memetakan alamat dan metode HTTP ke controller.
- **Controller:** membaca permintaan, memanggil service, lalu menyusun response.
- **Service:** memegang data dan aturan. Minggu ini berisi lima antrean tiruan dan fungsi `listQueues`.

Middleware dipasang dalam urutan tetap: pembaca JSON, pencatat permintaan, route di bawah `/api`, penangan alamat tidak dikenal (`notFound`), lalu penangan galat (`errorHandler`) yang harus paling akhir. Validasi query `?status=` dilakukan di server melalui middleware tersendiri.

Seluruh response memakai bentuk yang tetap. Response sukses membungkus payload dalam kunci `data`, sedangkan galat berbentuk `{ "error": { "code", "message" } }`.

### Minggu 10 — MySQL Database

Data antrean pindah dari array tiruan di memori ke basis data MySQL. Bentuk response API sama dengan Minggu 09; yang berubah hanya sumber datanya.

Perubahan arsitekturnya:

- **Schema dan data awal.** `database/schema.sql` membuat dua tabel (`users` dan `queues`), dan `database/seed.sql` mengisi dua petugas contoh serta lima antrean A001–A005. Keduanya dimuat otomatis oleh service `mysql` saat volume datanya masih kosong. Struktur tabel dan alasan desainnya ada di `docs/database.md`.
- **Satu koneksi dari server.** `server/src/config/database.js` membuka satu koneksi MySQL (`connectDatabase`), menyediakannya kepada lapisan service (`getConnection`), dan dapat menutupnya (`closeDatabase`). Koneksi dibuka **sebelum** port server dibuka, sehingga kegagalan database terlihat saat server dinyalakan, bukan pada permintaan pertama.
- **Service memegang SQL.** `queueService.js` memakai SQL berparameter (`?`) melalui `db.execute`. Nilai dari luar tidak pernah dirangkai ke teks SQL. Kolom disebut satu per satu (tanpa `SELECT *`) dan dipetakan dari `snake_case` ke `camelCase` dengan `AS`, sehingga bentuk data tetap sama dengan Minggu 09.
- **Controller menjadi `async`.** `listQueues` sekarang mengembalikan Promise, sehingga controller memakai `await`.
- **Fungsi tulis di service, belum di HTTP.** `createQueue`, `updateQueueStatus`, dan `deleteQueue` sudah ada di service. Endpoint HTTP-nya belum didaftarkan di route dan dibuka pada minggu berikutnya.
- **Docker Compose.** Service `mysql` memuat folder `database/` dan memiliki `healthcheck`. Service `server` memakai `depends_on` dengan `condition: service_healthy`, sehingga baru menyala setelah MySQL benar-benar siap menerima koneksi.

### Minggu 11 — REST API

Server melengkapi permukaan REST antrean dan web client mulai memakainya. Perubahan arsitekturnya:

- **Delapan endpoint.** `queueRoutes.js` mendaftarkan `GET /`, `POST /`, `GET /:id`, `PATCH /:id`, `DELETE /:id`, `POST /next`, dan `POST /:id/complete`, ditambah `GET /api/health`. Alamat tetap `/next` didaftarkan **sebelum** `/:id`; bila dibalik, kata `next` dibaca sebagai `id`. Kontrak lengkapnya ada di `docs/api.md`.
- **Aturan antrean pindah ke server.** `callNext` dan `completeQueue` di `queueService.js` menjalankan aturan yang sebelumnya ada di `web/src/queue.js`. Service melaporkan penolakan sebagai `{ ok: false, code, message }`, lalu controller memetakan `code` ke status HTTP lewat `STATUS_HTTP` (`QUEUE_NOT_FOUND` 404; `NO_WAITING_QUEUE`, `QUEUE_ALREADY_CALLED`, dan `INVALID_TRANSITION` 409). Kode yang belum didaftarkan menjadi 500, karena itu kesalahan program.
- **Validasi di server.** `middleware/validateQueue.js` (menggantikan `validateQueueQuery.js`) memeriksa bentuk query `status`, parameter `id` (bilangan bulat positif, dituliskan kembali sebagai angka), dan body `status`. Boleh tidaknya perpindahan status tetap aturan bisnis yang dijaga service.
- **Connection pool.** Satu koneksi diganti pool dengan maksimum 10 sambungan. Beberapa permintaan dapat dilayani bersamaan, permintaan ke-11 menunggu giliran, dan sambungan yang mati dapat diganti. Sebuah sambungan tetap diambil dan di-ping saat server menyala, supaya kesalahan kredensial atau host terlihat saat penyalaan.
- **CORS.** Paket `cors` dipasang di `app.js` sebelum `express.json()`. Asal yang diizinkan dibaca dari `WEB_ORIGIN` lewat `config.webOrigins`; asal yang tidak terdaftar tidak menerima header izin. Server tidak membuka API untuk semua asal.
- **Klien memanggil API.** `web/src/api/queueApi.js` memakai `fetch` dengan nama fungsi yang sama seperti sebelumnya, sehingga `useQueue.js` tidak perlu diubah. `web/src/storage.js` kini hanya menyimpan nomor milik perangkat, dan `web/src/queue.js` menyusut menjadi fungsi baca. Penyusutan itu menunjukkan bahwa aturan antrean kini hidup di satu tempat: dua klien tidak mungkin memutuskan hal yang berbeda.

## 5. Teknologi yang Digunakan

- **Docker Compose:** menjalankan lingkungan pengembangan.
- **MySQL:** menyimpan data antrean dan petugas sejak Week 10, dengan data yang bertahan di volume Docker.
- **HTML:** menyusun struktur konten.
- **CSS:** mengatur tampilan dan desain responsif.
- **JavaScript:** mengelola interaksi dan aturan antrean.
- **React:** membangun antarmuka berbasis komponen.
- **Vite:** menjalankan server pengembangan dan proses build.
- **React Router:** mengelola navigasi sisi klien.
- **localStorage:** menyimpan nomor antrean milik perangkat pada peramban (web client). Sebelum Week 11 ia juga menyimpan daftar antrean.
- **Node.js dan Express:** membangun server HTTP untuk API antrean.
- **mysql2:** driver MySQL yang dipakai server untuk query berparameter dan connection pool.
- **cors:** middleware Express yang menyatakan asal web client yang boleh memanggil API dari peramban.
- **fetch:** dipakai `queueApi.js` untuk memanggil REST API.

## 6. Struktur Arsitektur pada Checkpoint Week 08

```text
Browser
   |
   v
web/index.html
   |
   v
src/main.jsx
   |
   v
BrowserRouter
   |
   v
App.jsx
   |
   +-- HomePage
   +-- TakeQueuePage
   +-- AdminLoginPage
   +-- AdminDashboardPage
   +-- NotFoundPage
   |
   v
useQueue.js
   |
   v
api/queueApi.js
   |
   +-- queue.js
   |     +-- Aturan bisnis antrean
   |
   +-- storage.js
         +-- Penyimpanan lokal
              |
              v
           localStorage
```

Komponen `Layout.jsx` digunakan bersama untuk menyediakan kerangka halaman dan navigasi. `DataState.jsx` digunakan untuk menampilkan status pemuatan data, pesan galat, atau konten halaman.

Arsitektur ini menggambarkan jalur pengelolaan data pada sisi klien. Server dan MySQL telah disiapkan dalam lingkungan pengembangan, tetapi belum menjadi backend aktif untuk operasi antrean pada checkpoint ini.

### 6.1 Lapisan Server pada Week 10

```text
Klien (curl / peramban)
   |
   v
server.js            menyambung ke MySQL lebih dulu, baru membuka port 0.0.0.0
   |
   v
app.js               merakit urutan middleware
   |
   +-- express.json()
   +-- requestLogger
   +-- /api  ->  routes/index.js
   |               +-- /health  ->  healthRoutes   ->  healthController
   |               +-- /queues  ->  queueRoutes
   |                                  +-- validateQueueQuery
   |                                  +-- queueController (async)  ->  queueService
   |                                                                      |
   |                                                                      v
   |                                                       config/database.js (satu koneksi)
   |                                                                      |
   |                                                                      v
   |                                                       MySQL: tabel queues dan users
   +-- notFound       alamat lain menjadi ApiError 404
   +-- errorHandler   semua galat menjadi JSON seragam
```

Pada Week 09, kotak `queueService` berisi data tiruan di memori. Pada Week 10, isinya diganti query ke MySQL, sedangkan route, controller, dan bentuk response tidak berubah.

Server ini berdiri sendiri. Web client pada Week 10 belum memanggilnya dan tetap memakai jalur `localStorage` seperti pada diagram di atas.

### 6.2 Urutan Penyalaan pada Week 10

```text
1. mysql    menyala. Pada volume kosong, schema.sql lalu seed.sql dijalankan.
2. mysql    healthcheck (mysqladmin ping) menyatakan healthy.
3. server   baru dijalankan (depends_on: service_healthy).
4. server   await connectDatabase()
               berhasil -> lanjut ke langkah 5
               gagal    -> cetak petunjuk, process.exit(1)
5. server   createApp() lalu listen. Port baru terbuka setelah database tersambung.
6. web      menyala (menunggu server pada depends_on).
```

Urutan ini penting karena `depends_on` biasa hanya menunggu kontainer **berjalan**, bukan **siap**. Tanpa healthcheck, server dapat mencoba menyambung ke database yang belum menerima koneksi, lalu berhenti pada penyalaan pertama.

### 6.3 Lapisan Server pada Week 11

```text
Klien web (http://localhost:5173)  atau  curl
   |
   v
server.js            menyambung ke MySQL (pool) lebih dulu, baru membuka port 0.0.0.0
   |
   v
app.js               merakit urutan middleware
   |
   +-- cors({ origin: config.webOrigins })    asal web dibaca dari WEB_ORIGIN
   +-- express.json()
   +-- requestLogger
   +-- /api  ->  routes/index.js
   |               +-- /health  ->  healthRoutes  ->  healthController
   |               +-- /queues  ->  queueRoutes
   |                                  +-- POST /next               (didaftarkan sebelum /:id)
   |                                  +-- GET, POST /
   |                                  +-- GET, PATCH, DELETE /:id
   |                                  +-- POST /:id/complete
   |                                  |
   |                                  +-- validateQueueQuery / validateQueueId / validateQueueBody
   |                                  |      (satu berkas: validateQueue.js)
   |                                  v
   |                               queueController (async, memetakan penolakan ke status HTTP)
   |                                  |
   |                                  v
   |                               queueService  (SQL berparameter + aturan panggil/selesai)
   |                                  |
   |                                  v
   |                               config/database.js (pool, maksimum 10 sambungan)
   |                                  |
   |                                  v
   |                               MySQL: tabel queues dan users
   +-- notFound       alamat lain menjadi ApiError 404
   +-- errorHandler   semua galat menjadi JSON seragam
```

Dibandingkan Week 10, ada tiga tambahan: `cors` di awal rantai middleware, `validateQueue.js` pada route, dan pool menggantikan satu koneksi. Controller, service, dan bentuk response tidak berubah bentuknya.

### 6.4 Jalur Data Web Client pada Week 11

```text
Halaman (HomePage, TakeQueuePage, AdminDashboardPage)
   |
   v
useQueue.js         satu-satunya pemilik state antrean di klien
   |
   v
api/queueApi.js     permintaan() -> fetch(API_URL + alamat)
   |                                   |
   |                                   v
   |                        API server (http://localhost:3001/api)  ->  MySQL
   |
   +-- queue.js     hanya fungsi baca: currentCalled, nextInLine, waitingQueues,
   |                findQueue, summary
   |
   +-- storage.js   hanya nomor milik perangkat (kunci queueapp.nomor-saya.v2)
                       |
                       v
                    localStorage
```

Diagram di bagian 6 menggambarkan jalur lokal pada checkpoint Week 08. Sejak Week 11 jalurnya berganti seperti di atas, sedangkan `useQueue.js` dan halaman tidak perlu diubah.

## 7. Routing

Aplikasi menggunakan empat path utama dan satu rute cadangan:

- `/` — melihat antrean saat ini.
- `/queue` — mengambil nomor antrean.
- `/admin/login` — masuk sebagai petugas.
- `/admin/dashboard` — mengelola antrean.
- `*` — menampilkan halaman NotFound untuk alamat yang tidak terdaftar.

Navigasi dikelola oleh React Router tanpa memuat ulang seluruh dokumen HTML.

## 8. Pengelolaan Data dan Aturan Bisnis

`App.jsx` menggunakan `useQueue.js` sebagai pemilik state antrean. Halaman menerima data dan fungsi aksi melalui props sehingga setiap halaman tidak membuat salinan state antrean sendiri.

`queueApi.js` menyediakan operasi untuk:

- Membaca daftar antrean.
- Membuat antrean baru.
- Memanggil antrean berikutnya.
- Menyelesaikan antrean.

Operasi tersebut menggunakan Promise untuk menyimulasikan proses permintaan data.

`queue.js` berisi aturan bisnis, termasuk pembuatan nomor antrean dan perubahan status. `storage.js` menangani pembacaan serta penyimpanan data lokal.

### 8.1 Aturan Memanggil Antrean

Pemanggilan antrean harus mengikuti aturan berikut:

1. Sistem mencari antrean berstatus `WAITING` yang paling awal.
2. Jika tidak ada antrean berstatus `WAITING`, tidak ada antrean baru yang dipanggil.
3. Jika masih ada antrean berstatus `CALLED`, pemanggilan baru ditolak.
4. Jika tidak ada antrean yang sedang dipanggil, tepat satu antrean berstatus `WAITING` dapat berubah menjadi `CALLED`.
5. Petugas harus menyelesaikan antrean berstatus `CALLED` sebelum memanggil antrean berikutnya.

Dengan demikian, satu aksi pemanggilan hanya mengubah satu antrean dan tidak sekaligus menyelesaikan antrean sebelumnya.

Pada Week 10, urutan "paling awal" di sisi server dijamin oleh `ORDER BY created_at ASC`, dan index `idx_queues_status_created` dipasang untuk pasangan `status` + `created_at` ini.

### 8.2 Aturan Menyelesaikan Antrean

1. Petugas memilih aksi **Selesaikan** pada antrean yang sedang dipanggil.
2. Sistem memeriksa apakah perubahan status diperbolehkan.
3. Jika valid, status antrean berubah dari `CALLED` menjadi `COMPLETED`.
4. Setelah penyelesaian berhasil, petugas dapat memanggil antrean berikutnya jika masih ada antrean menunggu.

### 8.3 Pencatatan Waktu di Server (Week 10)

Pada sisi server, perubahan status dan pencatatan waktunya dilakukan dalam **satu pernyataan** `UPDATE`:

- `CALLED` mengisi `called_at` dengan `NOW()`.
- `COMPLETED` mengisi `completed_at` dengan `NOW()`.

Keduanya dijadikan satu agar tidak ada celah ketika antrean berstatus `CALLED` tetapi `called_at` masih kosong. `NOW()` dipakai agar seluruh catatan waktu berasal dari satu jam, yaitu jam database. Kolom waktu yang belum terjadi bernilai `NULL`, bukan tanggal palsu.

### 8.4 Aturan di Server pada Week 11

Sejak Week 11, aturan memanggil dan menyelesaikan antrean dijalankan oleh service di server, bukan oleh `web/src/queue.js`. Isi aturannya sama dengan bagian 8.1 dan 8.2:

- `callNext()` menolak dengan `QUEUE_ALREADY_CALLED` bila masih ada antrean `CALLED`, memilih antrean `WAITING` dengan `created_at` paling tua, dan menolak dengan `NO_WAITING_QUEUE` bila tidak ada yang menunggu.
- `completeQueue(id)` hanya mengizinkan `CALLED` → `COMPLETED`; selain itu ditolak `INVALID_TRANSITION`.

Klien hanya meminta aksinya. Tombol **Panggil** mengirim `POST /api/queues/next` tanpa menyebut antrean mana yang dipanggil, sehingga aturan "yang tertua lebih dulu" tidak dapat dilanggar dari klien. Penolakan yang muncul di dashboard petugas berasal dari API, bukan dari halaman.

## 9. Status Antrean

Antrean memiliki tiga status utama:

- `WAITING`: antrean sedang menunggu giliran.
- `CALLED`: antrean sedang dipanggil.
- `COMPLETED`: antrean telah selesai.

Perubahan status mengikuti aturan bisnis di lapisan antrean. Halaman tidak boleh mengubah status secara bebas tanpa mengikuti aturan tersebut.

Pada Week 10, daftar status yang sah dijaga di dua tempat: `ENUM('WAITING','CALLED','COMPLETED')` di `schema.sql`, dan konstanta `STATUS` di `queueService.js`. Nilai di keduanya harus selalu sama. Urutan perpindahannya (`WAITING` → `CALLED` → `COMPLETED`) dijaga oleh service, karena itu soal urutan kejadian yang tidak dapat dinyatakan sebagai constraint kolom.

## 10. Penanganan Kondisi Antarmuka

Aplikasi menangani tiga kondisi utama data:

1. **Memuat:** ditampilkan saat data sedang diminta.
2. **Siap:** data berhasil diperoleh dan konten dapat ditampilkan.
3. **Galat:** data gagal dimuat sehingga pesan kesalahan dan tombol coba lagi ditampilkan.

Aksi yang sedang diproses juga menggunakan status sibuk agar tombol terkait tidak mudah ditekan berulang kali.

Aksi antrean dan penyegaran daftar ditangani secara terpisah. Jika aksi sudah berhasil tetapi penyegaran daftar gagal, hasil aksi tersebut tidak boleh dilaporkan sebagai gagal hanya karena proses penyegaran mengalami masalah.

## 11. Lingkungan Pengembangan

Docker Compose menjalankan layanan web, server, dan MySQL. Layanan web menggunakan Vite untuk pengembangan antarmuka React.

Pada checkpoint Week 08, layanan server dan MySQL masih merupakan bagian dari lingkungan pengembangan. Operasi antrean pada Web MVP masih menggunakan lapisan data lokal, bukan backend aktif yang menyimpan data pada database terpusat.

Sejak Week 09, service `server` menjalankan Express melalui `npm run dev` (`node --watch`), sehingga server menyala ulang otomatis setiap berkas di `server/src/` disimpan. Dependency dipasang di dalam kontainer dengan `npm ci` hanya ketika `package-lock.json` berubah. Port di dalam kontainer adalah 3000, dan dipetakan ke port 3001 di komputer.

Sejak Week 10, service `mysql` (mysql:8.0) memuat folder `database/` ke `/docker-entrypoint-initdb.d` dalam mode hanya-baca. Berkas `.sql` dijalankan menurut urutan abjad, **hanya ketika volume `mysql_data` masih kosong**. Mengubah `schema.sql` atau `seed.sql` tidak memengaruhi database yang sudah ada; untuk menerapkannya ulang diperlukan `docker compose down -v`, yang menghapus data development. Service `mysql` memiliki `healthcheck`, dan service `server` menunggu status `healthy` sebelum dijalankan. Port MySQL di dalam kontainer adalah 3306, dan dipetakan ke port 3307 di komputer.

Dalam jaringan Docker, server menjangkau database dengan hostname `mysql` (nama service), bukan `localhost`. Nilai koneksi dibaca dari environment di `server/src/config/index.js` (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`), dan server menolak menyala bila nama database, pengguna, atau kata sandi kosong.

Sejak Week 11, service `server` juga menerima variabel `WEB_ORIGIN` (daftar asal web yang diizinkan CORS, dipisahkan koma tanpa spasi; bawaannya `http://localhost:5173`). Variabel itu harus terpasang pada blok `environment:` service `server`, karena yang membacanya adalah `server/src/config/index.js`. Server membuka satu pool MySQL dengan maksimum 10 sambungan. Web client membaca alamat API dari `VITE_API_URL`, dengan bawaan `http://localhost:3001/api`.

## 12. Batasan Sistem pada Checkpoint Week 08

- Operasi antrean belum menggunakan REST API sungguhan.
- Data antrean belum disimpan dalam database terpusat.
- Data lokal tidak otomatis tersinkronisasi antarperangkat.
- Login petugas masih berupa simulasi.
- Autentikasi dan otorisasi pengguna sungguhan belum tersedia.

Batasan tersebut menjadi bagian dari ruang lingkup pengembangan bertahap QueueApp. Integrasi backend dan database akan dikerjakan pada minggu praktikum berikutnya.

### Batasan Tambahan pada Week 09

Keadaan pada checkpoint Week 09:

- Server hanya memiliki dua endpoint baca: `GET /api/health` dan `GET /api/queues`.
- Data antrean di server adalah data tiruan di memori proses dan tidak berubah.
- Web client belum memanggil API server.
- Belum ada endpoint untuk mengambil, memanggil, atau menyelesaikan antrean melalui server.

### Batasan Tambahan pada Week 10

- Server tetap hanya memiliki dua endpoint baca. Data antrean sekarang dibaca dari MySQL dan bertahan di volume Docker.
- Fungsi buat, ubah status, dan hapus antrean sudah ada di lapisan service, tetapi belum ada endpoint HTTP-nya.
- Web client belum memanggil API server dan tetap memakai `localStorage`. Data di peramban dan data di MySQL belum terhubung.
- Tabel `users` sudah berisi dua petugas contoh dengan hash kata sandi, tetapi belum dipakai oleh endpoint mana pun. Login petugas tetap berupa simulasi.
- Server memakai satu koneksi MySQL. Sambungan hanya lewat jaringan internal Docker dan belum memakai TLS. Opsi `allowPublicKeyRetrieval: true` di `database.js` hanya untuk development; untuk produksi, gunakan TLS.
- Index `idx_queues_status_created` sudah dipasang, tetapi manfaatnya belum diukur. Pada lima baris, MySQL membaca seluruh tabel lebih cepat daripada membuka index.

### Batasan Tambahan pada Week 11

- Server memiliki delapan endpoint, tetapi belum ada autentikasi. Login petugas masih pemeriksaan bentuk di klien, dan endpoint seperti `POST /api/queues/next`, `PATCH`, dan `DELETE` dapat dipanggil siapa pun yang menjangkau API. Penjagaan token dibangun pada Week 13.
- CORS hanya membatasi peramban. Klien non-peramban seperti `curl` tidak terpengaruh, jadi CORS bukan pengganti autentikasi.
- `PATCH /api/queues/:id` dan `DELETE /api/queues/:id` tersedia di API tetapi belum dipakai web client.
- Percobaan `POST` ikut tersimpan di MySQL. Untuk kembali ke lima antrean awal diperlukan `docker compose down -v`, yang menghapus data development.
- Sambungan ke MySQL hanya lewat jaringan internal Docker dan belum memakai TLS. Opsi `allowPublicKeyRetrieval: true` hanya untuk development.
- Service `server` dijalankan dengan `node --watch`. Bila MySQL tidak siap saat server dinyalakan ulang, server berhenti dan tidak mencoba lagi sendiri; kontainernya tetap berstatus `Up` sampai dinyalakan ulang dengan `docker compose restart server`.
- Index `idx_queues_status_created` sudah dipasang, tetapi manfaatnya belum diukur.