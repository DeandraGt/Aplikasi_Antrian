
import { ApiError } from "../apiError.js";
import { DAFTAR_STATUS } from "../services/queueService.js";

export function validateQueueQuery(req, res, next) {
  const { status } = req.query;

  // Tidak diisi sama sekali — sah.
  // Penyaringan memang opsional.
  if (status === undefined) {
    return next();
  }

  // Parameter status hanya boleh ditulis satu kali.
  if (typeof status !== "string") {
    return next(
      new ApiError(
        400,
        "INVALID_QUERY",
        "Parameter status hanya boleh ditulis satu kali.",
      ),
    );
  }

  // Validasi status harus sesuai daftar status.
  if (!DAFTAR_STATUS.includes(status)) {
    return next(
      new ApiError(
        400,
        "INVALID_STATUS",
        `Status "${status}" tidak dikenal. Pilih salah satu: ${DAFTAR_STATUS.join(", ")}.`,
      ),
    );
  }

  next();
}
