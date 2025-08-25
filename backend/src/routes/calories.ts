import { Router } from "express";
import { z } from "zod";
import { estimateCalories } from "../services/ai";
import { db } from "../services/db";
import jwt from "jsonwebtoken";

const router = Router();
const Schema = z.object({ input: z.string().min(3) });

router.post("/", async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "Missing token" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };

    const { input } = Schema.parse(req.body);
    const data = await estimateCalories(input);

    const entry = await db.calorieEntry.create({
      data: {
        meal: data.meal,
        totalCalories: data.totalCalories,
        breakdown: data.breakdown,
        userId: decoded.userId,
      },
    });

    res.json(entry);
  } catch (e) {
    next(e);
  }
});

router.get("/", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "Missing token" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };

    const entries = await db.calorieEntry.findMany({
      where: { userId: decoded.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json(entries);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

export default router;
