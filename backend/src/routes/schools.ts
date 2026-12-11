import { Router } from "express";
import { z } from "zod";
import { School } from "../models/School.js";
import { schoolCatalog } from "../schoolCatalog.js";

export const schoolRouter = Router();

schoolRouter.get("/", async (req, res, next) => {
  try {
    const query = z.object({
      board: z.string().optional(),
      region: z.string().optional(),
      schoolType: z.enum(["Day School", "Boarding School", "Online School"]).optional(),
      search: z.string().trim().max(100).optional(),
      limit: z.coerce.number().int().min(1).max(50).default(50)
    }).parse(req.query);
    const filter: Record<string, unknown> = {};
    if (query.board) filter.board = query.board;
    if (query.region) filter.region = query.region;
    if (query.schoolType) filter.schoolType = query.schoolType;
    if (query.search) filter.$text = { $search: query.search };
    const schools = process.env.MONGODB_URI
      ? await School.find(filter).limit(query.limit).sort({ featured: -1, rating: -1 })
      : schoolCatalog.filter((school) =>
        (!query.board || school.board === query.board) &&
        (!query.region || school.region === query.region) &&
        (!query.schoolType || school.schoolType === query.schoolType) &&
        (!query.search || `${school.name} ${school.location} ${school.board}`.toLowerCase().includes(query.search.toLowerCase()))
      ).slice(0, query.limit);
    res.json({ schools, count: schools.length });
  } catch (error) {
    next(error);
  }
});

schoolRouter.get("/:id", async (req, res, next) => {
  try {
    const school = process.env.MONGODB_URI
      ? await School.findById(req.params.id)
      : schoolCatalog.find((item) => item._id === req.params.id);
    if (!school) {
      res.status(404).json({ error: "School not found" });
      return;
    }
    res.json({ school });
  } catch (error) {
    next(error);
  }
});
