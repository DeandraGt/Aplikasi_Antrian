import { Router } from 'express';
import {
  getQueues,
  getQueue,
  postQueue,
  patchQueue,
  deleteQueueById,
  postCallNext,
  postComplete,
} from '../controllers/queueController.js';
import {
  validateQueueQuery,
  validateQueueId,
  validateQueueBody,
} from '../middleware/validateQueue.js';

export const queueRoutes = Router();

/* Aksi petugas. Didaftarkan LEBIH DULU daripada route ber-:id.

   Express mencocokkan route dari atas ke bawah. Kalau `/:id` ada di atas,
   alamat `/api/queues/next` cocok dengannya dengan id = "next", lalu ditolak
   validateQueueId sebagai 400 INVALID_ID. Alamat tetap harus mendahului
   alamat berparameter. */
queueRoutes.post('/next', postCallNext);

/* Antrean sebagai resource. */
queueRoutes.get('/', validateQueueQuery, getQueues);
queueRoutes.post('/', postQueue);
queueRoutes.get('/:id', validateQueueId, getQueue);
queueRoutes.patch('/:id', validateQueueId, validateQueueBody, patchQueue);
queueRoutes.delete('/:id', validateQueueId, deleteQueueById);
queueRoutes.post('/:id/complete', validateQueueId, postComplete);