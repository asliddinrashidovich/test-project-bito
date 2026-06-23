import { Schema, model } from "mongoose";

const orderItemSchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    salePrice: {
      type: Number,
      required: true,
    },

    costPrice: {
      type: Number,
      required: true,
      select: false,
    },
  },
  {
    _id: false,
  },
);

const orderSchema = new Schema(
  {
    tenantId: {
      type: String,
      required: true,
      index: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending_payment", "paid"],
      default: "pending_payment",
    },

    items: [orderItemSchema],

    total: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Order = model("Order", orderSchema);
