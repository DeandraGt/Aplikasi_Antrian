# QueueApp — API Contract

Dokumen ini adalah kontrak REST API QueueApp pada checkpoint Week 11: alamat, metode, bentuk permintaan, bentuk response, dan kode galat. Server Express di `server/` adalah sumber kebenarannya; web client memakai API ini lewat `web/src/api/queueApi.js`. Bila sebuah endpoint berubah, dokumen ini diperbarui pada commit yang sama.

## 1. Ketentuan Umum

| Hal | Nilai |
|---|---|
| Base URL (dari komputer) | `http://localhost:3001/api` |
| Port di dalam kontainer | `3000` (dipetakan ke `3001` oleh `docker-compose.yml`) |
| Format | JSON, `Content-Type: application/json` |
| Autentikasi | Belum ada. Penjagaan token dibangun pada Week 13. |
| Sumber data | MySQL, tabel `queues` |

**Response sukses** dibungkus dalam kunci `data`:

```json
{ "data": ... }
```

**Response galat** selalu berbentuk:

```json
{ "error": { "code": "KODE_GALAT", "message": "Penjelasan yang dapat dibaca manusia." } }
```

**Waktu** ditulis sebagai ISO 8601 UTC, misalnya `"2026-09-04T08:02:00.000Z"`. Waktu yang belum terjadi bernilai `null`, bukan tanggal palsu.

## 2. Model Antrean

Seluruh endpoint antrean mengembalikan objek dengan bentuk yang sama:

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | angka | Ditentukan MySQL (`AUTO_INCREMENT`). |
| `queueNumber` | teks | Nomor yang dibaca manusia, misalnya `"A001"`. Diturunkan dari `id`. |
| `status` | teks | `WAITING`, `CALLED`, atau `COMPLETED`. |
| `createdAt` | teks (ISO 8601) | Waktu antrean dibuat. |
| `calledAt` | teks (ISO 8601) atau `null` | Waktu antrean dipanggil. |
| `completedAt` | teks (ISO 8601) atau `null` | Waktu antrean selesai. |

Nomor antrean, `createdAt`, `calledAt`, dan `completedAt` ditentukan server. Klien tidak dapat menuliskannya.

## 3. Ringkasan Endpoint

Delapan endpoint: satu untuk kesehatan server dan tujuh untuk antrean.

| Metode | Alamat | Kegunaan | Status sukses |
|---|---|---|---|
| `GET` | `/api/health` | Memeriksa bahwa server hidup. | `200` |
| `GET` | `/api/queues` | Daftar antrean, urut dari yang terawal. Filter `?status=` opsional. | `200` |
| `POST` | `/api/queues` | Mengambil nomor antrean baru. | `201` |
| `GET` | `/api/queues/:id` | Satu antrean menurut `id`. | `200` |
| `PATCH` | `/api/queues/:id` | Mengubah `status` satu antrean. | `200` |
| `DELETE` | `/api/queues/:id` | Menghapus satu antrean. | `200` |
| `POST` | `/api/queues/next` | Memanggil antrean `WAITING` tertua. | `200` |
| `POST` | `/api/queues/:id/complete` | Menandai antrean yang dipanggil sebagai selesai. | `200` |

Alamat tetap `/api/queues/next` didaftarkan **sebelum** `/api/queues/:id`. Bila urutannya dibalik, kata `next` dibaca sebagai `id` dan permintaan ditolak `400 INVALID_ID`.

## 4. Detail Endpoint

### 4.1 `GET /api/health`

Memeriksa bahwa server hidup. Tidak menyentuh database.

Response `200`:

```json
{
  "data": {
    "service": "queueapp-server",
    "status": "ok",
    "environment": "development",
    "uptimeSeconds": 53,
    "timestamp": "2026-12-11T21:08:36.538Z"
  }
}
```

### 4.2 `GET /api/queues`

Mengembalikan seluruh antrean, terurut menurut `created_at` dari yang terawal. Urutan ini menentukan siapa dipanggil berikutnya.

Query string (opsional):

| Parameter | Nilai | Keterangan |
|---|---|---|
| `status` | `WAITING`, `CALLED`, atau `COMPLETED` | Hanya mengembalikan antrean dengan status itu. Boleh ditulis satu kali. |

Response `200` (dipotong):

```json
{
  "data": [
    {
      "id": 1,
      "queueNumber": "A001",
      "status": "COMPLETED",
      "createdAt": "2026-09-04T08:02:00.000Z",
      "calledAt": "2026-09-04T08:05:00.000Z",
      "completedAt": "2026-09-04T08:11:00.000Z"
    },
    {
      "id": 4,
      "queueNumber": "A004",
      "status": "WAITING",
      "createdAt": "2026-09-04T08:15:00.000Z",
      "calledAt": null,
      "completedAt": null
    }
  ]
}
```

Galat: `400 INVALID_QUERY`, `400 INVALID_STATUS`.

### 4.3 `POST /api/queues`

Mengambil nomor antrean baru. Tidak memerlukan body: pengunjung tidak perlu mengisi data apa pun.

Server memasukkan baris berstatus `WAITING` lebih dulu, membaca `id` dari MySQL, lalu mengisi `queue_number` dari `id` itu. Dengan cara ini dua permintaan bersamaan tidak mungkin mendapat nomor yang sama.

Response `201` (contoh):

```json
{
  "data": {
    "id": 22,
    "queueNumber": "A022",
    "status": "WAITING",
    "createdAt": "2026-12-12T04:10:00.000Z",
    "calledAt": null,
    "completedAt": null
  }
}
```

Status `201`, bukan `200`, karena sesuatu yang baru dibuat.

### 4.4 `GET /api/queues/:id`

Mengembalikan satu antrean. `:id` harus bilangan bulat positif.

Response `200`: satu objek antrean di dalam `data`.

Galat: `400 INVALID_ID`, `404 QUEUE_NOT_FOUND`.

### 4.5 `PATCH /api/queues/:id`

Mengubah status satu antrean. Hanya `status` yang dapat diubah lewat API.

Body:

```json
{ "status": "CALLED" }
```

Perubahan status dan kolom waktunya dilakukan dalam satu pernyataan `UPDATE` dengan `NOW()`: `CALLED` mengisi `calledAt`, `COMPLETED` mengisi `completedAt`. Perpindahan mengikuti urutan `WAITING` → `CALLED` → `COMPLETED`; perpindahan yang tidak sah, misalnya `COMPLETED` kembali menjadi `CALLED`, ditolak oleh service.

Response `200`: antrean yang sudah diperbarui di dalam `data`.

Galat: `400 INVALID_ID`, `400 VALIDATION_ERROR`, `400 INVALID_STATUS`, `404 QUEUE_NOT_FOUND`, `409 INVALID_TRANSITION`.

### 4.6 `DELETE /api/queues/:id`

Menghapus satu antrean. Antrean yang dihapus tidak lagi muncul di `GET /api/queues`. Nomor antreannya tidak dipakai ulang, karena nomor diturunkan dari `id` yang tidak pernah diulang.

Galat: `400 INVALID_ID`, `404 QUEUE_NOT_FOUND`. Menghapus sesuatu yang tidak ada bukan keberhasilan.

### 4.7 `POST /api/queues/next`

Memanggil antrean berikutnya. Klien tidak menyebut antrean mana yang dipanggil; server yang menentukan sasarannya, sehingga aturan "yang tertua lebih dulu" tidak dapat dilanggar dari klien.

Aturan di server:

1. Bila masih ada antrean berstatus `CALLED`, pemanggilan ditolak.
2. Bila tidak ada, yang dipanggil adalah antrean `WAITING` dengan `created_at` paling tua.
3. Bila tidak ada antrean `WAITING`, pemanggilan ditolak.

Response `200`: antrean yang baru dipanggil, dengan `status` `CALLED` dan `calledAt` terisi.

Galat:

```json
{ "error": { "code": "QUEUE_ALREADY_CALLED", "message": "Antrean A003 masih dipanggil. Selesaikan lebih dulu." } }
```

```json
{ "error": { "code": "NO_WAITING_QUEUE", "message": "Tidak ada antrean yang menunggu." } }
```

Keduanya berstatus `409`.

### 4.8 `POST /api/queues/:id/complete`

Menandai satu antrean selesai. Hanya antrean berstatus `CALLED` yang dapat diselesaikan (`CALLED` → `COMPLETED`); selain itu ditolak.

Response `200`: antrean yang sudah selesai, dengan `status` `COMPLETED` dan `completedAt` terisi.

Galat: `400 INVALID_ID`, `404 QUEUE_NOT_FOUND`, `409 INVALID_TRANSITION`.

## 5. Kode Galat

| Kode | Status HTTP | Kapan terjadi |
|---|---|---|
| `INVALID_QUERY` | 400 | Parameter `status` ditulis lebih dari satu kali. |
| `INVALID_STATUS` | 400 | Nilai `status` (query atau body) bukan `WAITING`, `CALLED`, atau `COMPLETED`. |
| `INVALID_ID` | 400 | `:id` bukan bilangan bulat positif. |
| `VALIDATION_ERROR` | 400 | Body `PATCH` tidak memuat `status`. |
| `QUEUE_NOT_FOUND` | 404 | Tidak ada antrean dengan `id` tersebut. |
| `ROUTE_NOT_FOUND` | 404 | Alamat atau metode tidak terdaftar. Contoh pesan: `Alamat GET / tidak tersedia.` |
| `NO_WAITING_QUEUE` | 409 | Tidak ada antrean `WAITING` untuk dipanggil. |
| `QUEUE_ALREADY_CALLED` | 409 | Masih ada antrean berstatus `CALLED`. |
| `INVALID_TRANSITION` | 409 | Perpindahan status tidak diizinkan. |
| `INTERNAL_ERROR` | 500 | Galat tak terduga, termasuk kode penolakan service yang belum didaftarkan. Kolom `detail` hanya ikut terkirim saat `NODE_ENV=development`. |

Contoh galat nyata:

```json
{ "error": { "code": "INVALID_ID", "message": "Id antrean harus berupa angka. Diterima: \"abc\"." } }
```

```json
{ "error": { "code": "INVALID_STATUS", "message": "Status \"FOO\" tidak dikenal. Pilih salah satu: WAITING, CALLED, COMPLETED." } }
```

```json
{ "error": { "code": "QUEUE_NOT_FOUND", "message": "Antrean tidak ditemukan." } }
```

## 6. Validasi Masukan

Validasi dilakukan di server (`server/src/middleware/validateQueue.js`), bukan hanya di klien. Yang diperiksa di sana hanyalah **bentuk** masukan:

- **Query `status`** (`validateQueueQuery`): boleh kosong; bila diisi harus satu nilai yang sah.
- **Parameter `id`** (`validateQueueId`): harus cocok dengan bilangan bulat positif, lalu dituliskan kembali sebagai angka agar controller dan service menerima tipe yang benar. `/api/queues/abc` ditolak `400 INVALID_ID`, bukan `404`, karena yang salah adalah bentuk permintaannya.
- **Body `status`** (`validateQueueBody`): wajib ada dan harus nilai yang sah.

Boleh tidaknya sebuah perpindahan status adalah aturan bisnis, dan dijaga service.

Seluruh nilai dari luar masuk ke MySQL lewat tanda tanya (`?`), tidak pernah dirangkai ke teks SQL.

## 7. CORS

Peramban melarang halaman dari satu alamat memanggil alamat lain, kecuali alamat yang dipanggil mengizinkannya. Web client berjalan di `http://localhost:5173` dan API di `http://localhost:3001`, sehingga API harus menyatakan asal yang diizinkan.

- Asal yang diizinkan dibaca dari variabel `WEB_ORIGIN`. Bawaannya `http://localhost:5173`. Lebih dari satu asal dipisahkan koma tanpa spasi.
- Asal yang tidak terdaftar tidak menerima header `Access-Control-Allow-Origin`. Server tidak membuka API untuk semua asal (`*`).
- Yang menolak adalah peramban, bukan server. Karena itu log server tetap mencatat `200` walaupun peramban memblokir response.
- CORS hanya membatasi peramban. Klien non-peramban seperti `curl` tidak terpengaruh, jadi CORS bukan pengganti autentikasi.

## 8. Pemakaian oleh Web Client

`web/src/api/queueApi.js` adalah satu-satunya pintu web client ke API. Alamat dasarnya dibaca dari `VITE_API_URL`, dengan bawaan `http://localhost:3001/api`.

| Fungsi di `queueApi.js` | Permintaan |
|---|---|
| `ambilDaftarAntrean()` | `GET /api/queues` |
| `buatAntrean()` | `POST /api/queues` |
| `panggilAntreanBerikutnya()` | `POST /api/queues/next` |
| `selesaikanAntrean(id)` | `POST /api/queues/:id/complete` |

Endpoint `GET /api/queues/:id`, `PATCH`, dan `DELETE` tersedia untuk klien lain, tetapi belum dipakai web client.

Fungsi tersebut membuka envelope `data` sehingga pemanggilnya menerima antrean atau daftar antrean apa adanya. Galat dibungkus dalam `GalatApi` dengan dua jenis asal:

- **Server menjawab dengan galat.** `code` dan `message` diambil dari body galat API.
- **Server tidak terjangkau.** Kodenya `NETWORK_ERROR` dengan pesan "Tidak dapat menghubungi server antrean. Periksa koneksi Anda, lalu coba lagi."

Bila body galat tidak berbentuk yang diharapkan, misalnya proxy menjawab dengan HTML, kodenya `UNKNOWN_ERROR`.

Peramban hanya menyimpan **nomor milik perangkat** di `localStorage` (kunci `queueapp.nomor-saya.v2`). Daftar antrean selalu datang dari API.

## 9. Mencoba dari Terminal

Perintah berikut berjalan di Git Bash, macOS, dan Linux. Di Windows PowerShell, pakai `curl.exe` (bukan `curl`).

```bash
# Kesehatan server dan daftar antrean
curl -s http://localhost:3001/api/health
curl -s http://localhost:3001/api/queues
curl -s "http://localhost:3001/api/queues?status=WAITING"

# Satu antrean
curl -s http://localhost:3001/api/queues/1

# Mengambil nomor baru (menambah satu baris di database)
curl -s -X POST http://localhost:3001/api/queues

# Memanggil antrean berikutnya, lalu menyelesaikannya
curl -s -X POST http://localhost:3001/api/queues/next
curl -s -X POST http://localhost:3001/api/queues/3/complete

# Galat yang disengaja
curl -s http://localhost:3001/api/queues/abc
curl -s "http://localhost:3001/api/queues?status=FOO"
curl -s http://localhost:3001/api/queues/9999
```

Untuk `PATCH` dengan body JSON, `Invoke-RestMethod` lebih mudah di PowerShell karena tidak bermasalah dengan tanda kutip:

```powershell
Invoke-RestMethod -Method Patch -Uri http://localhost:3001/api/queues/4 `
  -ContentType "application/json" -Body '{"status":"CALLED"}'
```

Percobaan `POST` dan `PATCH` mengubah data di MySQL. Untuk kembali ke lima antrean awal (A001–A005), jalankan `docker compose down -v` lalu `docker compose up -d`. Perintah itu menghapus seluruh data MySQL development.