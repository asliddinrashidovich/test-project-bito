import { Request, Response, NextFunction } from "express";

export const roleMiddleware =
  (roles: ("admin" | "cashier")[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!(req as any).user) {
      return res.status(401).json({
        message: "Unauthenticated",
      });
    }

    if (!roles.includes((req as any).user.role)) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
