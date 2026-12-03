import { Request, Response, NextFunction } from "express";

export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  const { name, category, value, description } = req.body ?? {};
  if (
    typeof name !== "string" || !name.trim() ||
    typeof category !== "string" || !category.trim() ||
    typeof value !== "number" || !Number.isFinite(value) ||
    (description !== undefined && typeof description !== "string")
  ) {
    res.status(400).json({ message: "Invalid treasure data" });
    return;
  }
  next();
};
