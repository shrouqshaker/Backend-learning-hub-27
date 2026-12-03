import { Request, Response } from "express";
import mongoose from "mongoose";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { category } = req.query;
    if (category !== undefined && (typeof category !== "string" || !category.trim())) {
      return res.status(400).json({ message: "Category must be a non-empty string" });
    }
    const filter = category === undefined ? {} : { category: category.trim() };
    const treasures = await Treasure.find(filter);
    return res.status(200).json({ message: "Treasures retrieved successfully", treasures });
  } catch (error) {
    console.error("Failed to list treasures:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, category, value, description } = req.body;
    const treasure = await Treasure.create({ name: name.trim(), category: category.trim(), value, description });
    return res.status(201).json({ message: "Treasure created successfully", treasure });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: "Invalid treasure data" });
    }
    console.error("Failed to create treasure:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    if (typeof id !== "string" || !mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Invalid treasure ID" });
    }
    const treasure = await Treasure.findById(id);
    if (!treasure) return res.status(404).json({ message: "Treasure not found" });
    return res.status(200).json({ treasure });
  } catch (error) {
    console.error("Failed to get treasure:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
