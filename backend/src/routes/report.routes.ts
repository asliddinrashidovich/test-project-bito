import { Router } from "express";

import { authMiddleware } from "../middlewares/auth.middleware";
import { ReportController } from "../controllers/report.controller";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

router.get(
  "/sales",
  authMiddleware,
  roleMiddleware(["admin"]),
  ReportController.sales,
);

export default router;
