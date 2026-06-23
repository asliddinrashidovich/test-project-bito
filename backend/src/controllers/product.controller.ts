import { Request, Response } from "express";
import { ProductService } from "../services/product.service";
import { productDTO } from "../dto/product.dto";

export class ProductController {
  static async search(req: Request, res: Response) {
    const search = String(req.query.search || "");
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const result = await ProductService.searchProducts(
      (req as any).user!.tenantId,
      search,
      page,
      limit,
    );

    return res.json({
      ...result,
      products: result.products.map(productDTO),
    });
  }
}
