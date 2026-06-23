import { Request, Response } from "express";
import { verifyHmac } from "../utils/hmac";
import { WebhookService } from "../services/webhook.service";

export class WebhookController {
  static async payment(req: Request, res: Response) {
    console.log("NODE_ENV:", process.env.NODE_ENV);
    // Production: HMAC signature verify
    if (process.env.NODE_ENV != "development") {
      const signature = req.header("x-signature");
      if (!signature) {
        return res.status(401).json({ message: "Missing signature" });
      }
      const valid = verifyHmac(req.body, signature);
      if (!valid) {
        return res.status(401).json({ message: "Invalsid signature" });
      }
    }

    const { eventId, tenantId, orderId } = req.body;
    const result = await WebhookService.processPayment(
      eventId,
      tenantId,
      orderId,
    );
    return res.json(result);
  }
}
