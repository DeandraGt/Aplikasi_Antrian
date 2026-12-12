import mysql from 'mysql2/promise';
import { config } from './index.js';

/* Berapa banyak sambungan yang boleh hidup bersamaan. Sepuluh jauh lebih dari
   cukup untuk aplikasi sebesar ini; angkanya diberi nama supaya terbaca sebagai
   keputusan, bukan kebetulan. */
const BATAS_KONEKSI = 10;

let pool = null;

export async function connectDatabase() {
  pool = mysql.createPool({
    ...config.database,

    /* Kolom waktu dibaca sebagai UTC, apa pun zona waktu komputer yang
       menjalankan container.

       Tanpa baris ini mysql2 menerjemahkan '2026-09-04 08:02:00' memakai zona
       waktu proses Node — sehingga response bisa berbeda jam di komputer yang
       berbeda, padahal isinya database sama. Bug semacam itu tidak muncul di
       mesin sendiri dan baru terlihat ketika orang lain menjalankannya.

       Hasilnya objek Date, yang oleh JSON.stringify ditulis sebagai ISO 8601:
           "2026-09-04T08:02:00.000Z" — bentuk yang dibaca web client. */
    timezone: 'Z',

    /* Tambahan di luar modul. MySQL 8 memakai caching_sha2_password, dan
       mysql2 versi baru menolak mengambil kunci publik RSA tanpa TLS.
       Untuk development, sambungan hanya lewat jaringan internal Docker,
       jadi risikonya diterima. Untuk produksi, pakai opsi `ssl`. */
    allowPublicKeyRetrieval: true,

    connectionLimit: BATAS_KONEKSI,

    /* Ketika kesepuluh sambungan sedang terpakai, permintaan berikutnya
       MENUNGGU giliran — bukan langsung ditolak. Untuk API antrean, menunggu
       sebentar jauh lebih baik daripada galat. */
    waitForConnections: true,
    queueLimit: 0,
  });

  /* createPool tidak menyambung apa pun sampai query pertama datang — ia hanya
     menyiapkan wadahnya. Karena itu satu sambungan diambil dan diuji di sini,
     supaya kesalahan kredensial atau host ketahuan SEKARANG, saat server
     menyala, bukan pada permintaan pertama pengguna. */
  const koneksi = await pool.getConnection();
  await koneksi.ping();
  koneksi.release();

  const { host, port, database } = config.database;
  console.log(
    `[queueapp] terhubung ke MySQL ${host}:${port}/${database} ` +
      `(pool, maksimum ${BATAS_KONEKSI} koneksi)`
  );
  return pool;
}

/* Dipakai lapisan service. Ia sengaja melempar, bukan menyambung sendiri:
   kalau ini terpanggil sebelum connectDatabase(), yang salah adalah urutan
   penyalaan server — dan itu harus terlihat, bukan ditambal diam-diam. */
export function getPool() {
  if (!pool) {
    throw new Error('Database belum tersambung — connectDatabase() harus dipanggil lebih dulu.');
  }
  return pool;
}

/* Nama lama dari Minggu 10. queueService.js masih memanggil getConnection()
   sampai Langkah 2 mengganti pemakaiannya ke getPool(). Alias ini membuat
   server tetap jalan di antara kedua langkah. Tambahan di luar modul. */
export const getConnection = getPool;

/* Menutup seluruh sambungan dengan rapi, dipakai saat server dimatikan. */
export async function closeDatabase() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}