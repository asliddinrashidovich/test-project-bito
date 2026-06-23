import { Order } from "../models/Order";

export class ReportService {
  static async sales(tenantId: string, from: Date, to: Date) {
    return Order.aggregate([
      {
        $match: {
          tenantId,

          status: "paid",

          createdAt: {
            $gte: from,
            $lte: to,
          },
        },
      },

      {
        $unwind: "$items",
      },

      {
        $facet: {
          topProducts: [
            {
              $group: {
                _id: "$items.productId",

                name: {
                  $first: "$items.name",
                },

                quantity: {
                  $sum: "$items.quantity",
                },
              },
            },

            {
              $sort: {
                quantity: -1,
              },
            },

            {
              $limit: 10,
            },
          ],

          totals: [
            {
              $group: {
                _id: null,

                revenue: {
                  $sum: {
                    $multiply: ["$items.salePrice", "$items.quantity"],
                  },
                },

                margin: {
                  $sum: {
                    $multiply: [
                      {
                        $subtract: ["$items.salePrice", "$items.costPrice"],
                      },

                      "$items.quantity",
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    ]);
  }
}
