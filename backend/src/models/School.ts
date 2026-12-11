import { Schema, model } from "mongoose";

export interface ISchool {
  name: string;
  location: string;
  region: string;
  schoolType: "Day School" | "Boarding School" | "Online School";
  board: string;
  grades: string;
  rating: number;
  fees: string;
  feeValue: number;
  image: string;
  featured: boolean;
  established: string;
  students: string;
  accent: string;
  description: string;
  features: string[];
}

const schoolSchema = new Schema<ISchool>({
  name: { type: String, required: true, unique: true },
  location: { type: String, required: true },
  region: { type: String, required: true, index: true },
  schoolType: { type: String, enum: ["Day School", "Boarding School", "Online School"], required: true, index: true },
  board: { type: String, required: true, index: true },
  grades: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 5 },
  fees: { type: String, required: true },
  feeValue: { type: Number, required: true },
  image: { type: String, required: true },
  featured: { type: Boolean, default: false },
  established: String,
  students: String,
  accent: String,
  description: { type: String, required: true },
  features: [{ type: String }]
}, { timestamps: true });

export const School = model<ISchool>("School", schoolSchema);
