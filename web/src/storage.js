/* Kunci diberi akhiran versi. Bentuknya tidak berubah sejak Minggu 07, jadi
   v2 dipertahankan: nomor yang sudah dipegang pengunjung tetap dikenali
   setelah aplikasi disambungkan ke API. */
export const KUNCI_NOMOR_SAYA = "queueapp.nomor-saya.v2";

/* ---- Nomor saya ----------------------------------------------------------
   Sejak Minggu 11 daftar antrean hidup di server (MySQL), bukan di peramban.
   Yang tersisa di sini hanya id antrean milik pengunjung ini: server tidak
   tahu siapa yang memegang nomor mana (pengunjung mengambil nomor tanpa
   akun), jadi hanya perangkat ini yang dapat mengingatnya. */
export function muatNomorSaya() {
  try {
    const angka = Number(localStorage.getItem(KUNCI_NOMOR_SAYA));
    return Number.isInteger(angka) && angka > 0 ? angka : null;
  } catch {
    /* Dapat gagal pada mode penyamaran atau ketika penyimpanan diblokir. */
    return null;
  }
}

export function simpanNomorSaya(id) {
  try {
    localStorage.setItem(KUNCI_NOMOR_SAYA, JSON.stringify(id));
  } catch {
    /* Boleh gagal tanpa menghentikan aplikasi. Nomornya tetap sah di server,
       hanya tidak diingat setelah halaman dimuat ulang. */
  }
}