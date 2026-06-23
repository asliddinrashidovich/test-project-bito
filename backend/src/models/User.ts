import { Schema, model } from "mongoose";

export type UserRole = "admin" | "cashier";

const userSchema = new Schema(
  {
    tenantId: {
      type: String,
      required: true,
      index: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: ["admin", "cashier"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const User = model("User", userSchema);
