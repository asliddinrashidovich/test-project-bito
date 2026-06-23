import { Request, Response } from "express";

import { OrderService } from "../services/order.service";
import { cashierOrderDTO } from "../dto/cashier-order.dto";

export class OrderController {
  static async create(req: Request, res: Response) {
    const result = await OrderService.createOrder(
      (req as any).user!.tenantId,
      (req as any).user!.userId,
      (req as any).body.items,
    );

    return res.status(201).json({
      id: result?._id,
      status: result?.status,
      total: result?.total,
    });
  }

  static async getReceipt(req: Request, res: Response) {
    const { id } = req.params;
    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Invalid order id" });
    }

    const order = await OrderService.getReceipt(
      id,
      (req as any).user!.tenantId,
    );

    return res.json(cashierOrderDTO(order));
  }
}
