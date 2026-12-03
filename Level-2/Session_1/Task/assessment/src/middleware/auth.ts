import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/token";

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const authorization = req.get("Authorization");
  if (!authorization) {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  const match = /^Bearer\s+(\S+)$/i.exec(authorization);
  if (!match) {
    res.status(401).json({ message: "Invalid or expired token" });
    return;
  }
  try {
    req.user = verifyToken(match[1]);
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
    return;
  }
  next();
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.user?.role !== role) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
    next();
  };
};
