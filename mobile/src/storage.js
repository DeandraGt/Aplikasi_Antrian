import AsyncStorage from "@react-native-async-storage/async-storage";
/* Kunci disamakan dengan web, termasuk akhiran versinya. Keduanya toh
   menyimpan hal yang sama, dan penamaan yang sama memudahkan menjelaskan
   bahwa ini catatan PER PERANGKAT — bukan data bersama.
   Justru di sinilah kehadiran client kedua membuat sesuatu terlihat: nomor
   yang diambil di HP tidak dikenal oleh peramban di komputer, dan sebaliknya.
   Servernya sama, antreannya sama, tetapi "nomor saya" memang milik
   perangkat, karena pengunjung tidak punya akun (FR-02). */
export const KUNCI_NOMOR_SAYA = "queueapp.nomor-saya.v2";
export async function muatNomorSaya() {
  try {
    const teks = await AsyncStorage.getItem(KUNCI_NOMOR_SAYA);
    const angka = Number(teks);
    return Number.isInteger(angka) && angka > 0 ? angka : null;
  } catch {
    /* Penyimpanan tidak dapat dibaca. Aplikasi tetap berjalan — pengunjung
       hanya perlu mengetikkan nomornya sendiri di layar Nomor Saya. */
    return null;
  }
}
export async function simpanNomorSaya(id) {
  try {
    await AsyncStorage.setItem(KUNCI_NOMOR_SAYA, String(id));
  } catch {
    /* Gagal menyimpan bukan alasan berhenti: nomornya sudah terlanjur dibuat
       di server, hanya catatan "ini nomor saya" yang tidak bertahan. */
  }
}
