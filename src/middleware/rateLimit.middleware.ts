import rateLimit from "express-rate-limit";

export const rateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: (req: any) => {
    // can be fetched from DB using tenantId
    return 60;
  },
  keyGenerator: (req: any) =>
    req.headers["x-tenant-id"] || req.ip,
  standardHeaders: true,
  legacyHeaders: false
});
