import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../services/auth.service";
import { Role } from "../types/auth";

// Authentication Middleware
export function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {

  const header = req.headers.authorization;

  const token = header?.startsWith("Bearer ")
    ? header.slice(7)
    : undefined;

  if (!token) {
    res.status(401).json({
      error: "Missing or malformed Authorization header",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ["HS256"],
    });

    if (
      typeof decoded !== "object" ||
      typeof decoded.sub !== "number" ||
      typeof decoded.username !== "string" ||
      (decoded.role !== "USER" && decoded.role !== "ADMIN")
    ) {
      res.status(401).json({
        error: "Invalid token payload",
      });
      return;
    }

    req.user = {
      sub: decoded.sub,
      username: decoded.username,
      role: decoded.role,
    };

  } catch {
    res.status(401).json({
      error: "Invalid or expired token",
    });
    return;
  }

  next();
}

// Authorization Middleware
export function authorizeRole(...allowed: Role[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {

    if (!req.user || !allowed.includes(req.user.role)) {
      res.status(403).json({
        error: "Forbidden: insufficient role",
      });
      return;
    }

    next();
  };
}