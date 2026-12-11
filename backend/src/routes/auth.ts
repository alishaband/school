import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { config } from "../config.js";
import { User } from "../models/User.js";

export const authRouter = Router();

const credentialsSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  email: z.email(),
  password: z.string().min(8).max(72)
});

function issueToken(id: string, role: "parent" | "admin") {
  return jwt.sign({ role }, config.requireJwtSecret(), { subject: id, expiresIn: config.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
}

authRouter.post("/register", async (req, res, next) => {
  try {
    const input = credentialsSchema.parse(req.body);
    if (!input.name) {
      res.status(400).json({ error: "Name is required" });
      return;
    }
    if (await User.exists({ email: input.email })) {
      res.status(409).json({ error: "An account already exists for this email" });
      return;
    }
    const user = await User.create({
      name: input.name,
      email: input.email,
      passwordHash: await bcrypt.hash(input.password, 12)
    });
    res.status(201).json({
      token: issueToken(user.id, user.role),
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    next(error);
  }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const input = credentialsSchema.omit({ name: true }).parse(req.body);
    const user = await User.findOne({ email: input.email }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }
    res.json({
      token: issueToken(user.id, user.role),
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    next(error);
  }
});
