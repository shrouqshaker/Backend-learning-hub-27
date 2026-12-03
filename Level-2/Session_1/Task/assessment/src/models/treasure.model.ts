import mongoose, { Document } from "mongoose";

export interface ITreasure extends Document {
  name: string;
  category: string;
  value: number;
  description?: string;
}

const treasureSchema = new mongoose.Schema<ITreasure>({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
});

export const Treasure = mongoose.model<ITreasure>("Treasure", treasureSchema);
