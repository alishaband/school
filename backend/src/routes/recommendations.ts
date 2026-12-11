import axios from "axios";
import { Router } from "express";
import { z } from "zod";
import { config } from "../config.js";

export const recommendationRouter = Router();

const preferenceSchema = z.object({
  board: z.string().optional(),
  region: z.string().optional(),
  budget: z.coerce.number().positive().optional(),
  priorities: z.array(z.string()).optional()
});

recommendationRouter.post("/", async (req, res, next) => {
  try {
    const preferences = preferenceSchema.parse(req.body);
    const response = await axios.post(`${config.mlUrl}/recommend`, preferences, { timeout: 5000 });
    res.json(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      res.status(503).json({ error: "Recommendation service is unavailable" });
      return;
    }
    next(error);
  }
});
