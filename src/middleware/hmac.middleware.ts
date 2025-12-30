import crypto from "crypto";
import { Request, Response, NextFunction } from "express";

/**
 * Replace this with DB lookup
 */
const TENANTS: Record<string, any> = {
  booking_app_1: {
    apiKey: "pk_live_12345",
    apiSecret: "sk_live_9f8a7c6d...",
    active: true
  }
};

export function hmacMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const tenantId = req.header("x-tenant-id");
  const apiKey = req.header("x-api-key");
  const timestamp = req.header("x-timestamp");
  const signature = req.header("x-signature");

  if (!tenantId || !apiKey || !timestamp || !signature) {
    return res.status(401).json({ message: "Missing auth headers" });
  }

  const tenant = TENANTS[tenantId];
  if (!tenant || !tenant.active) {
    return res.status(401).json({ message: "Invalid tenant" });
  }

  if (tenant.apiKey !== apiKey) {
    return res.status(401).json({ message: "Invalid API key" });
  }

  // ⏱ Replay protection (5 min window)
  const now = Date.now();
  if (Math.abs(now - Number(timestamp)) > 5 * 60 * 1000) {
    return res.status(401).json({ message: "Request expired" });
  }

  const expectedSignature = crypto
    .createHmac("sha256", tenant.apiSecret)
    .update(JSON.stringify(req.body) + timestamp)
    .digest("hex");

  if (expectedSignature !== signature) {
    return res.status(401).json({ message: "Invalid signature" });
  }

  // Attach tenant info
  (req as any).tenantId = tenantId;

  next();
}
