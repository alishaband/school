import axios from "axios";
import { Router } from "express";
import { z } from "zod";
import { config } from "../config.js";
import { schoolCatalog } from "../schoolCatalog.js";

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
    if (process.env.ML_SERVICE_URL) {
      const response = await axios.post(`${config.mlUrl}/recommend`, preferences, { timeout: 5000 });
      res.json(response.data);
      return;
    }
    const recommendations = schoolCatalog
      .filter((school) =>
        (!preferences.board || school.board === preferences.board) &&
        (!preferences.region || school.region === preferences.region) &&
        (preferences.budget === undefined || school.feeValue <= preferences.budget)
      )
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5)
      .map((school, index) => ({
        school,
        score: Number((0.92 - index * 0.04).toFixed(3)),
        reasons: [
          preferences.board && school.board === preferences.board ? `${preferences.board} curriculum match` : "Strong academic fit",
          preferences.region && school.region === preferences.region ? `Located in ${preferences.region}` : "Highly rated by parents"
        ]
      }));
    res.json({ recommendations });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      res.status(503).json({ error: "Recommendation service is unavailable" });
      return;
    }
    next(error);
  }
});
