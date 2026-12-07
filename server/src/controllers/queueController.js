import { listQueues } from "../services/queueService.js";

/* GET /api/queues — daftar antrean hari ini (FR-01).
   Query string status sudah divalidasi oleh validateQueueQuery.

   Sejak Minggu 10 fungsi ini async: listQueues membaca dari MySQL, dan
   hasilnya baru ada setelah ditunggu dengan await. */
export async function getQueues(req, res) {
  const queues = await listQueues({ status: req.query.status });

  return res.status(200).json({
    data: queues,
  });
}