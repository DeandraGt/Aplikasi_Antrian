import { ApiError } from '../apiError.js';
import { DAFTAR_STATUS } from '../services/queueService.js';

const daftarStatus = DAFTAR_STATUS.join(', ');

/* ---- Query string: GET /api/queues?status=... ----------------------------
   Penyaringan bersifat opsional; bila diisi, harus salah satu status yang sah. */
export function validateQueueQuery(req, res, next) {
  const { status } = req.query;

  if (status === undefined) {
    return next();
  }

  /* ?status=WAITING&status=CALLED membuat Express memberi sebuah array, bukan
     string. Ditolak: satu permintaan menyaring satu status. */
  if (typeof status !== 'string') {
    return next(
      new ApiError(400, 'INVALID_QUERY', 'Parameter status hanya boleh ditulis satu kali.')
    );
  }

  if (!DAFTAR_STATUS.includes(status)) {
    return next(
      new ApiError(
        400,
        'INVALID_STATUS',
        `Status "${status}" tidak dikenal. Pilih salah satu: ${daftarStatus}.`
      )
    );
  }

  next();
}

/* ---- Parameter alamat: /api/queues/:id -----------------------------------
   Segalanya di alamat URL berupa teks — `/api/queues/7` memberi string "7",
   bukan angka 7. Yang diperiksa di sini bahwa teks itu benar-benar bilangan
   bulat positif.

   Kenapa penting padahal SQL-nya sudah berparameter? Karena tanpa pemeriksaan
   ini, `/api/queues/abc` diteruskan ke database, MySQL mengubah 'abc' menjadi
   0, dan hasilnya 404 "antrean tidak ditemukan" — jawaban yang menyesatkan.
   Yang sebenarnya terjadi adalah permintaannya salah bentuk, dan 400 dengan
   penjelasan jauh lebih menolong daripada 404 yang membingungkan.

   Nilai yang sudah diperiksa dituliskan kembali sebagai ANGKA, sehingga
   controller dan service menerima tipe yang benar tanpa mengubahnya lagi. */
export function validateQueueId(req, res, next) {
  const { id } = req.params;

  if (!/^[1-9]\d*$/.test(id)) {
    return next(
      new ApiError(400, 'INVALID_ID', `Id antrean harus berupa angka. Diterima: "${id}".`)
    );
  }

  req.params.id = Number(id);
  next();
}

/* ---- Body: PATCH /api/queues/:id -----------------------------------------
   Satu-satunya kolom yang boleh diubah lewat API adalah `status`. Nomor
   antrean dan ketiga kolom waktu ditentukan server — membiarkan klien
   menuliskannya berarti membiarkannya mengarang riwayat.

   Perhatikan yang diperiksa di sini hanyalah BENTUKNYA: statusnya dikenal atau
   tidak. Apakah perpindahan ke status itu diizinkan dari status sekarang —
   COMPLETED tidak dapat kembali menjadi CALLED — adalah aturan bisnis, dan itu
   dijaga service. */
export function validateQueueBody(req, res, next) {
  const { status } = req.body ?? {};

  if (status === undefined) {
    return next(
      new ApiError(
        400,
        'VALIDATION_ERROR',
        `Field status wajib diisi. Pilih salah satu: ${daftarStatus}.`
      )
    );
  }

  if (!DAFTAR_STATUS.includes(status)) {
    return next(
      new ApiError(
        400,
        'INVALID_STATUS',
        `Status "${status}" tidak dikenal. Pilih salah satu: ${daftarStatus}.`
      )
    );
  }

  next();
}