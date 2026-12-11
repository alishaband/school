import type { Request, Response } from "express";

let connectionPromise: Promise<unknown> | undefined;

async function connectDatabase(): Promise<unknown> {
  const [{ default: mongoose }, { config }] = await Promise.all([
    import("mongoose"),
    import("../backend/src/config.js")
  ]);
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose);
  connectionPromise ??= mongoose.connect(config.mongoUri);
  return connectionPromise;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const path = req.url?.split("?")[0];
  const isPublicCatalog = req.method === "GET" && (path === "/api/schools" || path?.startsWith("/api/schools/"));
  const isHealthCheck = path === "/api/health";
  if (!isHealthCheck && (!isPublicCatalog || process.env.MONGODB_URI)) {
    await connectDatabase();
  }
  const { app } = await import("../backend/src/app.js");
  app(req, res);
}
