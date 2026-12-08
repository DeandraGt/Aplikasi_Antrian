/* Membaca satu variabel angka. Bila kosong atau bukan angka, pakai default —
   server tetap hidup, dan itu memang yang diinginkan untuk nilai seperti PORT. */
function angka(nilai, bawaan) {
  const hasil = Number.parseInt(nilai, 10);
  return Number.isInteger(hasil) ? hasil : bawaan;
}

/* Membaca satu variabel yang WAJIB ada. Tidak ada nilai bawaan yang masuk akal
   untuk nama database atau kata sandi — menebaknya hanya menunda kegagalan
   sampai permintaan pertama, ketika penyebabnya sudah jauh lebih sulit dikenali
   daripada saat server dinyalakan. */
function wajib(nama) {
  const nilai = process.env[nama];

  if (!nilai) {
    throw new Error(
      `Environment variable ${nama} belum diisi. Salin .env.example menjadi .env, ` +
        'lalu jalankan ulang. Lihat README bagian "Menjalankan Proyek".'
    );
  }

  return nilai;
}

export const config = Object.freeze({
  /* development | production. Dipakai error handler untuk memutuskan seberapa
     banyak detail galat yang boleh ikut terkirim ke klien. */
  environment: process.env.NODE_ENV || 'development',

  /* Port DI DALAM container. Port yang diketik di browser (3001) adalah
     pemetaannya di host — urusan docker-compose.yml, bukan urusan server. */
  port: angka(process.env.PORT, 3000),

  /* Bentuk objeknya sengaja sama persis dengan yang diminta mysql2, sehingga
     dapat diteruskan apa adanya tanpa disusun ulang di tempat lain.

     DB_HOST bernilai "mysql" — nama service pada docker-compose.yml, yang oleh
     Docker disediakan sebagai hostname di dalam network. Bukan localhost:
     di dalam container, localhost berarti container itu sendiri. */
  database: Object.freeze({
    host: process.env.DB_HOST || 'localhost',
    port: angka(process.env.DB_PORT, 3306),
    database: wajib('DB_NAME'),
    user: wajib('DB_USER'),
    password: wajib('DB_PASSWORD'),
  }),

  /* Asal (alamat) web client yang boleh memanggil API dari peramban, dipakai
     oleh CORS di app.js. Boleh lebih dari satu, dipisah koma:
     WEB_ORIGIN=http://localhost:5173,http://127.0.0.1:5173

     Bawaannya alamat Vite pada pengembangan lokal. Spasi di sekitar koma
     dibuang, dan entri kosong (misalnya koma di akhir) diabaikan. */
  webOrigins: Object.freeze(
    (process.env.WEB_ORIGIN || 'http://localhost:5173')
      .split(',')
      .map((asal) => asal.trim())
      .filter(Boolean)
  ),
});