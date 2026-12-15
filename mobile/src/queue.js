export const STATUS = Object.freeze({
  WAITING: "WAITING",
  CALLED: "CALLED",
  COMPLETED: "COMPLETED",
});
export const LABEL_STATUS = Object.freeze({
  WAITING: "Menunggu",
  CALLED: "Dipanggil",
  COMPLETED: "Selesai",
});
/* Antrean yang sedang dipanggil, atau null. */
export function currentCalled(queues) {
  return queues.find((queue) => queue.status === STATUS.CALLED) ?? null;
}
export function waitingQueues(queues) {
  return queues.filter((queue) => queue.status === STATUS.WAITING);
}
export function findQueue(queues, id) {
  return queues.find((queue) => queue.id === id) ?? null;
}

/* Mencari menurut nomor yang dibaca manusia, bukan id.
Dipakai layar "Nomor Saya" ketika pengunjung mengetikkan nomornya sendiri.
Perbandingannya mengabaikan besar-kecil huruf dan spasi di ujung, karena
yang mengetik adalah manusia yang sedang berdiri dalam antrean. */
export function findByNumber(queues, nomor) {
  const dicari = String(nomor).trim().toUpperCase();
  return (
    queues.find((queue) => queue.queueNumber?.toUpperCase() === dicari) ?? null
  );
}
/* Berapa antrean menunggu yang berada DI DEPAN antrean ini.
Daftar dari API selalu terurut menurut created_at, jadi posisinya cukup
dihitung dari urutan — tidak perlu membandingkan waktu satu per satu.
Mengembalikan null bila antrean itu sendiri tidak sedang menunggu. */
export function berapaDiDepan(queues, id) {
  const menunggu = waitingQueues(queues);
  const posisi = menunggu.findIndex((queue) => queue.id === id);
  return posisi === -1 ? null : posisi;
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