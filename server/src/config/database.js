import mysql from 'mysql2/promise';
import { config } from './index.js';

let koneksi = null;

export async function connectDatabase() {
  koneksi = await mysql.createConnection({
    ...config.database,

    /* Kolom waktu dibaca sebagai UTC, apa pun zona waktu komputer yang
       menjalankan container.

       Tanpa baris ini mysql2 menerjemahkan '2026-09-04 08:02:00' memakai zona
       waktu proses Node — sehingga response bisa berbeda jam di komputer yang
       berbeda, padahal isinya database sama. Bug semacam itu tidak muncul di
       mesin sendiri dan baru terlihat ketika orang lain menjalankannya.

       Hasilnya objek Date, yang oleh JSON.stringify ditulis sebagai ISO 8601:
           "2026-09-04T08:02:00.000Z"

       Bentuk yang sama persis dengan Minggu 09, dan yang sama dengan yang
       dihasilkan web client sendiri (web/src/queue.js). Menyimpang darinya —
       misalnya mengirim '2026-09-04 08:02:00' apa adanya — membuat
       `new Date(...)` di sisi klien berperilaku berbeda antar peramban.

       Penerjemahan ke bentuk yang dibaca manusia tetap tugas klien
       (web/src/format.js). */
    timezone: 'Z',

    /* Tambahan di luar modul. MySQL 8 memakai caching_sha2_password, dan
       mysql2 versi baru menolak mengambil kunci publik RSA tanpa TLS.
       Untuk development, sambungan hanya lewat jaringan internal Docker,
       jadi risikonya diterima. Untuk produksi, pakai opsi `ssl`. */
    allowPublicKeyRetrieval: true,
  });

  /* createConnection sudah menyambung, tetapi ping memastikan sambungannya
     benar-benar hidup dan kredensialnya diterima — bukan sekadar objeknya
     terbentuk. */
  await koneksi.ping();

  const { host, port, database } = config.database;
  console.log(`[queueapp] terhubung ke MySQL ${host}:${port}/${database}`);
  return koneksi;
}

/* Dipakai lapisan service. Ia sengaja melempar, bukan menyambung sendiri:
   kalau ini terpanggil sebelum connectDatabase(), yang salah adalah urutan
   penyalaan server — dan itu harus terlihat, bukan ditambal diam-diam. */
export function getConnection() {
  if (!koneksi) {
    throw new Error('Database belum tersambung — connectDatabase() harus dipanggil lebih dulu.');
  }
  return koneksi;
}

/* Menutup sambungan dengan rapi, dipakai saat server dimatikan. */
export async function closeDatabase() {
  if (koneksi) {
    await koneksi.end();
    koneksi = null;
  }
}