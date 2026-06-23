import mongoose from "mongoose";

import { Product } from "../models/Product";
import { Order } from "../models/Order";

export class OrderService {
  static async createOrder(
    tenantId: string,
    userId: string,
    items: {
      productId: string;
      quantity: number;
    }[],
  ) {

    try {
      const orderItems = [];

      let total = 0;

      for (const item of items) {
        const product = await Product.findOneAndUpdate(
          {
            _id: item.productId,

            tenantId,

            stock: {
              $gte: item.quantity,
            },
          },
          {
            $inc: {
              stock: -item.quantity,
            },
          },
          {
            returnDocument: "after",
          },
        ).select("+costPrice");

        if (!product) {
          throw new Error("Insufficient stock");
        }

        orderItems.push({
          productId: product._id,

          name: product.name,

          quantity: item.quantity,

          salePrice: product.salePrice,

          costPrice: product.costPrice,
        });

        total += product.salePrice * item.quantity;
      }

      const order = await Order.create(
        [
          {
            tenantId,

            createdBy: userId,

            status: "pending_payment",

            items: orderItems,

            total,
          },
        ]
      );


      return order[0];
    } catch (error) {

      throw error;
    } finally {
    }
  }
  
  static async getReceipt(orderId: string, tenantId: string) {
    const order = await Order.findOne({
      _id: orderId,
      tenantId,
    });

    if (!order) {
      throw new Error("Order not found");
    }

    return order;
  }
}
