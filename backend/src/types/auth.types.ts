export interface JwtPayload {
  userId: string;
  tenantId: string;
  role: "admin" | "cashier";
}