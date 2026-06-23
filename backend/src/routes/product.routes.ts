import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { ProductController } from "../controllers/product.controller";

const router = Router();

router.get("/", authMiddleware, ProductController.search);

export default router;
