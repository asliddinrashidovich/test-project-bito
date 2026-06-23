import client from "./client";
import type { Order, ProductsResponse, Receipt, SalesReport } from "../types";

export const authApi = {
  login: async (
    email: string,
    password: string,
  ): Promise<{ token: string }> => {
    const res = await client.post("/auth/login", { email, password });
    return res.data;
  },
};

export const productApi = {
  search: async (params: {
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<ProductsResponse> => {
    const res = await client.get("/products", { params });
    return res.data;
  },
};

export const orderApi = {
  create: async (
    items: { productId: string; quantity: number }[],
  ): Promise<Order> => {
    const res = await client.post("/orders", { items });
    return res.data;
  },

  getReceipt: async (id: string): Promise<Receipt> => {
    const res = await client.get(`/orders/${id}`);
    return res.data;
  },
};

export const reportApi = {
  sales: async (from: string, to: string): Promise<SalesReport[]> => {
    const res = await client.get("/reports/sales", { params: { from, to } });
    return res.data;
  },
};

export const webhookApi = {
  simulatePayment: async (orderId: string, tenantId: string) => {
    const res = await client.post(
      "/webhooks/payment",
      {
        orderId,
        tenantId,
        eventId: crypto.randomUUID(),
      },
      {
        headers: {
          "x-signature": "test-signature",
        },
      },
    );
    return res.data;
  },
};
