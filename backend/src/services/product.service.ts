import { Product } from "../models/Product";

export class ProductService {
  static async searchProducts(
    tenantId: string,
    search = "",
    page = 1,
    limit = 10,
  ) {
    const query = {
      tenantId,

      ...(search && {
        name: {
          $regex: search,
          $options: "i",
        },
      }),
    };

    const [products, total] = await Promise.all([
      Product.find(query)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Product.countDocuments(query),
    ]);

    return {
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }
}
