import { Router } from "express";

import { authMiddleware } from "../middlewares/auth.middleware";
import { OrderController } from "../controllers/order.controller";

const router = Router();

router.post("/", authMiddleware, OrderController.create);
router.get("/:id", authMiddleware, OrderController.getReceipt);

export default router;
