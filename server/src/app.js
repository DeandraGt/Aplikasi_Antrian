
import express from "express";
import { routes } from "./routes/index.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  /* Membaca body JSON menjadi req.body. */
  app.use(express.json());

  app.use(requestLogger);

  /* Seluruh API berada di bawah /api. */
  app.use("/api", routes);

  app.use(notFound);
  app.use(errorHandler);

  // Mengembalikan instance Express
  return app;
}
