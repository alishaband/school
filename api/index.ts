import type { Request, Response } from "express";
import mongoose from "mongoose";
import { app } from "../backend/src/app.js";
import { config } from "../backend/src/config.js";

let connectionPromise: Promise<typeof mongoose> | undefined;

function connectDatabase(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose);
  connectionPromise ??= mongoose.connect(config.mongoUri);
  return connectionPromise;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  await connectDatabase();
  app(req, res);
}
