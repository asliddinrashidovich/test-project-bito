import { Request, Response } from "express";
import { ReportService } from "../services/report.service";

export class ReportController {
  static async sales(req: Request, res: Response) {
    const from = new Date(String(req.query.from));
    const to = new Date(String(req.query?.to));
    const report = await ReportService.sales((req as any)?.user!.tenantId, from, to);
    return res.json(report);
  }
}
