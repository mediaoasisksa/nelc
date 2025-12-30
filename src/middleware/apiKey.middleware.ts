import { Request, Response, NextFunction } from "express";

export function apiKeyMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey || apiKey !== process.env.X_API_KEY) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid API Key"
    });
  }

  next();
}
