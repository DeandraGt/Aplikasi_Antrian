import { ApiError } from '../apiError.js';
import {
  listQueues,
  findQueue,
  createQueue,
  updateQueueStatus,
  deleteQueue,
  callNext,
  completeQueue,
} from '../services/queueService.js';

/* Kode penolakan dari service → status HTTP. Service tidak tahu soal HTTP;
   penerjemahannya ada di sini. */
const STATUS_HTTP = Object.freeze({
  QUEUE_NOT_FOUND: 404,
  NO_WAITING_QUEUE: 409,
  QUEUE_ALREADY_CALLED: 409,
  INVALID_TRANSITION: 409,
});

/* Meneruskan hasil service: yang berhasil menjadi response, yang ditolak
   menjadi galat yang ditangani errorHandler.

   Kode yang tidak dikenal menjadi 500, bukan 400. Itu memang benar: kode
   penolakan baru yang lupa didaftarkan di sini adalah kesalahan program, dan
   kesalahan program bukan kesalahan pengguna. */
function kirim(res, hasil, statusSukses = 200) {
  if (!hasil.ok) {
    throw new ApiError(STATUS_HTTP[hasil.code] ?? 500, hasil.code, hasil.message);
  }
  res.status(statusSukses).json({ data: hasil.queue });
}

/* GET /api/queues — daftar antrean (FR-01).
   Query string `status` sudah dipastikan sah oleh validateQueueQuery. */
export async function getQueues(req, res) {
  const queues = await listQueues({ status: req.query.status });
  res.status(200).json({ data: queues });
}

/* GET /api/queues/:id — satu antrean. */
export async function getQueue(req, res) {
  const queue = await findQueue(req.params.id);
  if (!queue) {
    throw new ApiError(404, 'QUEUE_NOT_FOUND', 'Antrean tidak ditemukan.');
  }
  res.status(200).json({ data: queue });
}

/* POST /api/queues — mengambil nomor baru (FR-02).

   201, bukan 200: sesuatu yang baru DIBUAT. Bedanya bukan sekadar angka —
   client dapat membedakan "ini sudah ada" dari "ini baru saja jadi" tanpa
   membaca isinya. */
export async function postQueue(req, res) {
  kirim(res, await createQueue(), 201);
}

/* PATCH /api/queues/:id — mengubah status. Bentuk body sudah diperiksa
   validateQueueBody; boleh-tidaknya perpindahan diputuskan service. */
export async function patchQueue(req, res) {
  kirim(res, await updateQueueStatus(req.params.id, req.body.status));
}

/* DELETE /api/queues/:id */
export async function deleteQueueById(req, res) {
  const terhapus = await deleteQueue(req.params.id);
  if (!terhapus) {
    throw new ApiError(404, 'QUEUE_NOT_FOUND', 'Antrean tidak ditemukan.');
  }
  res.status(200).json({ data: { id: req.params.id } });
}

/* POST /api/queues/next — memanggil antrean WAITING tertua (FR-06). */
export async function postCallNext(req, res) {
  kirim(res, await callNext());
}

/* POST /api/queues/:id/complete — menandai satu antrean selesai (FR-07). */
export async function postComplete(req, res) {
  kirim(res, await completeQueue(req.params.id));
}