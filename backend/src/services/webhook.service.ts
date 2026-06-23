import { Order } from "../models/Order";
import { PaymentEvent } from "../models/PaymentEvent";
import { invalidateReportCache } from "../utils/cache";

export class WebhookService {
  static async processPayment(
    eventId: string,
    tenantId: string,
    orderId: string,
  ) {
    const alreadyProcessed = await PaymentEvent.findOne({
      eventId,
    });

    if (alreadyProcessed) {
      return {
        success: true,
        duplicate: true,
      };
    }

    const order = await Order.findOne({
      _id: orderId,
      tenantId,
    });

    if (!order) {
      throw new Error("Order not found");
    }

    if (order.status === "paid") {
      await PaymentEvent.create({
        eventId,
      });

      return {
        success: true,
      };
    }

    order.status = "paid";

    await order.save();
    await PaymentEvent.create({
      eventId,
    });
    await invalidateReportCache(tenantId);

    return {
      success: true,
    };
  }
}
