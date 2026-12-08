import express from "express";
import cors from "cors";
import { config } from "./config/index.js";
import { routes } from "./routes/index.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  /* --- CORS, baru diperlukan sejak Minggu 11 -------------------------------
     Peramban melarang halaman dari satu alamat memanggil alamat lain, kecuali
     alamat yang dipanggil menyatakan bahwa ia mengizinkannya. Web client
     berjalan di http://localhost:5173 sedangkan API di http://localhost:3001 —
     port berbeda sudah dihitung sebagai "alamat lain".

     Sampai Minggu 10 aturan ini tidak pernah terasa, karena tidak ada halaman
     yang memanggil API. Begitu keduanya disambungkan, permintaan pertama
     langsung ditolak peramban dengan pesan yang menyebut "CORS policy" —
     dan yang menolak adalah PERAMBAN, bukan server. Karena itu di log server
     permintaannya terlihat berhasil 200, yang membuatnya membingungkan.

     Daftar alamatnya disebutkan, bukan dibuka untuk semua (`origin: '*'`).
     Membuka untuk semua berarti halaman mana pun di internet boleh memanggil
     API ini dari peramban pengunjung — sekarang belum berbahaya karena belum
     ada data pribadi, tetapi kebiasaannya dibangun sebelum ada yang bisa
     dicuri (NFR-03). */
  app.use(cors({ origin: config.webOrigins }));

  /* Membaca body JSON menjadi req.body. Minggu 09 belum punya endpoint yang
     menerima body — POST baru masuk pada Minggu 11 — tetapi tanpa baris ini
     req.body bernilai undefined, dan itu termasuk penyebab kebingungan yang
     paling sering saat endpoint POST pertama dibuat. */
  app.use(express.json());

  app.use(requestLogger);

  /* Seluruh API berada di bawah /api. */
  app.use("/api", routes);

  app.use(notFound);
  app.use(errorHandler);

  // Mengembalikan instance Express
  return app;
}