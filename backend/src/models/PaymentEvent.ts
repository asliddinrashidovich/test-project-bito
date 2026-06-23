import { Schema, model } from "mongoose";

const paymentEventSchema = new Schema({
  eventId: {
    type: String,
    required: true,
    unique: true,
  },

  processedAt: {
    type: Date,
    default: Date.now,
  },
});

export const PaymentEvent = model("PaymentEvent", paymentEventSchema);
