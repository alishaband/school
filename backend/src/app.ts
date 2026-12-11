import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config.js";
import { errorHandler, notFound } from "./middleware/error.js";
import { authRouter } from "./routes/auth.js";
import { paymentRouter } from "./routes/payments.js";
import { recommendationRouter } from "./routes/recommendations.js";
import { schoolRouter } from "./routes/schools.js";

export const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: config.clientUrl, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "schoolscout-api" }));
app.use("/api/auth", authRouter);
app.use("/api/schools", schoolRouter);
app.use("/api/recommendations", recommendationRouter);
app.use("/api/payments", paymentRouter);
app.use(notFound);
app.use(errorHandler);
