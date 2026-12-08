/* =============================================================================
   queueApi.js — satu-satunya pintu ke data antrean
   =============================================================================
   Mulai Minggu 07, tidak ada satu pun komponen yang mengubah data antrean
   sendiri. Semuanya lewat berkas ini.

   Sampai Minggu 10 berkas ini berpura-pura menjadi server: datanya dari
   localStorage, dan setiap fungsinya mengembalikan Promise supaya bentuknya
   sama dengan pemanggilan jaringan. Sejak Minggu 11 ia benar-benar memanggil
   API lewat fetch(). Nama fungsi, parameter, bentuk hasil, dan bentuk galatnya
   tidak berubah — sehingga useQueue dan seluruh komponen tidak perlu disentuh.
   Itulah gunanya lapisan ini: satu berkas yang berubah, bukan sepuluh.

   Perbandingannya dengan API pada PRD §30:

     ambilDaftarAntrean()          GET    /api/queues
     buatAntrean()                 POST   /api/queues
     panggilAntreanBerikutnya()    POST   /api/queues/next
     selesaikanAntrean(id)         POST   /api/queues/:id/complete

   Aturan antrean (siapa yang boleh dipanggil, kapan boleh diselesaikan) tidak
   lagi ada di sini maupun di queue.js. Semuanya dijaga server.
   ========================================================================== */

/* Alamat dasar API. Bisa diganti lewat variabel VITE_API_URL tanpa mengubah
   kode; bila tidak diisi, dipakai alamat API pada pengembangan lokal. */
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001/api";

/* Galat dari API membawa code DAN message, mengikuti bentuk response galat
   pada PRD §31:

       { "error": { "code": "QUEUE_NOT_FOUND", "message": "..." } }

   code untuk dibaca program, message untuk dibaca manusia.

   Ada dua jenis galat:
   1. Server menjawab, tetapi dengan galat (400, 404, 409, 500, ...). Kode dan
      pesannya diambil dari body response.
   2. Server tidak terjangkau sama sekali (API mati, jaringan putus, alamat
      salah). Tidak ada response yang dapat dibaca, jadi kodenya NETWORK_ERROR. */
export class GalatApi extends Error {
  constructor(code, message) {
    super(message);
    this.name = "GalatApi";
    this.code = code;
  }
}

/* Satu fungsi untuk seluruh permintaan, supaya penanganan galatnya hanya
   ditulis sekali. */
async function permintaan(alamat, opsi = {}) {
  let response;

  try {
    response = await fetch(API_URL + alamat, {
      headers: { "Content-Type": "application/json" },
      ...opsi,
    });
  } catch {
    /* Jenis 2. Pesan aslinya ("Failed to fetch") tidak menolong siapa pun,
       jadi diganti kalimat yang menyebutkan apa yang mungkin terjadi. */
    throw new GalatApi(
      "NETWORK_ERROR",
      "Tidak dapat menghubungi server antrean. Periksa koneksi Anda, lalu coba lagi.",
    );
  }

  /* 204 No Content tidak punya body untuk dibaca. API ini belum memakainya,
     tetapi memeriksanya lebih murah daripada melacak galat JSON parse. */
  const isi =
    response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    /* Jenis 1. Body galat SEHARUSNYA berbentuk PRD §31 — tetapi "seharusnya"
       bukan jaminan: proxy atau gateway bisa saja menjawab dengan HTML.
       Karena itu bentuknya diperiksa, tidak dipercaya begitu saja. */
    throw new GalatApi(
      isi?.error?.code ?? "UNKNOWN_ERROR",
      isi?.error?.message ?? `Permintaan gagal (${response.status}).`,
    );
  }

  /* Seluruh response sukses dibungkus envelope `data` (PRD §30). Membukanya di
     sini membuat pemanggil menerima antrean atau daftar antrean apa adanya —
     persis seperti sebelum ada API. */
  return isi?.data;
}

/* GET /api/queues — seluruh antrean hari ini, urut dari yang terawal. */
export function ambilDaftarAntrean() {
  return permintaan("/queues");
}

/* POST /api/queues — membuat satu nomor baru dan mengembalikannya (FR-02). */
export function buatAntrean() {
  return permintaan("/queues", { method: "POST" });
}

/* POST /api/queues/next — memanggil antrean WAITING tertua (FR-06).

   Perhatikan klien tidak menyebutkan antrean mana yang harus dipanggil. Ia
   hanya meminta aksinya dijalankan; servernya yang menentukan sasarannya —
   dan itu yang membuat aturan "yang tertua lebih dulu" tidak dapat dilanggar
   dari sini. */
export function panggilAntreanBerikutnya() {
  return permintaan("/queues/next", { method: "POST" });
}

/* POST /api/queues/:id/complete — menandai satu antrean selesai (FR-07). */
export function selesaikanAntrean(id) {
  return permintaan(`/queues/${id}/complete`, { method: "POST" });
}