import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
  void _next;
  if (error instanceof ZodError) {
    res.status(400).json({ error: "Invalid request", details: error.flatten() });
    return;
  }
  if (error instanceof Error) {
    console.error(error);
    res.status(500).json({ error: error.message });
    return;
  }
  res.status(500).json({ error: "Unexpected server error" });
}
