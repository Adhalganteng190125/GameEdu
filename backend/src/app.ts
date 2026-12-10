import express from "express";
import cors from "cors";
import { env } from "./config/env";
import { healthRouter } from "./routes/health.routes";
import { soalRouter } from "./routes/soal.routes";
import { authRouter } from "./routes/auth.routes";
import { requireAuthentication } from "./controllers/auth.controller";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";

export const app = express();

app.use(cors({
  origin(origin, callback) {
    const isConfiguredOrigin = origin === env.corsOrigin;
    const isLocalDevelopmentOrigin = process.env.NODE_ENV !== "production" &&
      origin !== undefined &&
      /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);

    callback(null, isConfiguredOrigin || isLocalDevelopmentOrigin);
  },
  credentials: true,
}));
app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/soal", requireAuthentication, soalRouter);

app.use(notFoundHandler);
app.use(errorHandler);
