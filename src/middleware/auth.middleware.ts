import crypto from "crypto";
import { Request, Response, NextFunction } from "express";

/**
 * Replace with DB lookup in production
 */
const TENANTS: Record<string, any> = {
  booking_app_1: {
    apiKey: "pk_live_12345",
    apiSecret: "sk_live_9f8a7c6d...",
    active: true
  }
};

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const apiKey = req.header("x-api-key");
  const tenantId = req.header("x-tenant-id");
  const timestamp = req.header("x-timestamp");
  const signature = req.header("x-signature");

  /**
   * 🔵 HMAC MODE (preferred)
   */
  if (tenantId && apiKey && timestamp && signature) {
    const tenant = TENANTS[tenantId];

    if (!tenant || !tenant.active) {
      return res.status(401).json({ message: "Invalid tenant" });
    }

    if (tenant.apiKey !== apiKey) {
      return res.status(401).json({ message: "Invalid API key" });
    }

    // Replay protection (5 minutes)
    const now = Date.now();
    if (Math.abs(now - Number(timestamp)) > 5 * 60 * 1000) {
      return res.status(401).json({ message: "Request expired" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", tenant.apiSecret)
      .update(JSON.stringify(req.body) + timestamp)
      .digest("hex");

    if (expectedSignature !== signature) {
      return res.status(401).json({ message: "Invalid HMAC signature" });
    }

    // Attach tenant context
    (req as any).tenantId = tenantId;
    (req as any).authMode = "HMAC";
    return next();
  }

  /**
   * 🟢 API KEY MODE (fallback)
   */
  if (apiKey && apiKey === process.env.X_API_KEY) {
    (req as any).authMode = "API_KEY";
    return next();
  }

  return res.status(401).json({
    message: "Unauthorized (x-api-key or HMAC required)"
  });
}
