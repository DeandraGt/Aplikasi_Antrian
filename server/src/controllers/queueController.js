
import { listQueues } from "../services/queueService.js";

/* GET /api/queues — daftar antrean hari ini (FR-01).
   Query string status sudah divalidasi oleh validateQueueQuery.
*/
export function getQueues(req, res) {
  const queues = listQueues({ status: req.query.status });

  return res.status(200).json({
    data: queues,
  });
}
