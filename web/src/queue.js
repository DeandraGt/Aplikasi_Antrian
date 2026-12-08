export const STATUS = Object.freeze({
  WAITING: "WAITING",
  CALLED: "CALLED",
  COMPLETED: "COMPLETED",
});

/* ---- Membaca daftar antrean ----------------------------------------------
   Sejak Minggu 11 berkas ini hanya berisi fungsi BACA. Semua yang mengubah
   antrean — mengambil nomor, memanggil, menyelesaikan — beserta aturan
   perpindahan statusnya pindah ke server (queueService.js), karena aturan
   yang hidup di dua tempat suatu hari akan berbeda.

   Penyusutan inilah buktinya bahwa aturan antrean kini hidup di satu tempat.
   Dua klien tidak mungkin lagi memutuskan hal yang berbeda.

   Fungsi di bawah dipakai halaman untuk menyusun tampilan dari daftar yang
   sudah diterima dari API. Mereka menerima daftar antreannya saja (array),
   karena yang dipegang halaman adalah daftar dari useQueue. Tidak satu pun
   mengubah daftarnya. */
export function currentCalled(queues) {
  return queues.find((queue) => queue.status === STATUS.CALLED) ?? null;
}

/* Antrean WAITING tertua — yang akan dipanggil berikutnya (FR-06).
   Daftar selalu tersusun menurut waktu pembuatan, jadi yang pertama
   ditemukan sudah pasti yang tertua. */
export function nextInLine(queues) {
  return queues.find((queue) => queue.status === STATUS.WAITING) ?? null;
}

export function waitingQueues(queues) {
  return queues.filter((queue) => queue.status === STATUS.WAITING);
}

/* Mencari satu antrean menurut id. Sejak Minggu 11 tinggal satu pemakainya:
   useQueue, untuk menemukan kembali nomor milik pengunjung ini di dalam
   daftar terbaru yang datang dari API. */
export function findQueue(queues, id) {
  return queues.find((queue) => queue.id === id) ?? null;
}

export function summary(queues) {
  const hitung = (status) =>
    queues.filter((queue) => queue.status === status).length;

  return {
    waiting: hitung(STATUS.WAITING),
    called: hitung(STATUS.CALLED),
    completed: hitung(STATUS.COMPLETED),
    total: queues.length,
  };
}