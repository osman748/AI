import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "./db.js";
import type { AuthRequest, AuthUser } from "./types.js";

export const authenticate: RequestHandler = (req, res, next) => {
  const authReq = req as AuthRequest;
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Authentication required." });
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) throw new Error("JWT_SECRET is not configured safely.");
    const payload = jwt.verify(header.slice(7), secret) as AuthUser;
    void prisma.user.findUnique({ where: { id: payload.id }, select: { id: true, name: true, email: true, role: true, sessionVersion: true } })
      .then(user => {
        if (!user || (payload.sessionVersion ?? 0) !== user.sessionVersion) return res.status(401).json({ error: "Session expired. Please sign in again." });
        authReq.user = user;
        next();
      })
      .catch(next);
  } catch {
    return res.status(401).json({ error: "Invalid or expired session." });
  }
};

export function allowRoles(...roles: AuthUser["role"][]): RequestHandler {
  return (req, res, next) => {
    const authReq = req as AuthRequest;
    if (!authReq.user || !roles.includes(authReq.user.role)) return res.status(403).json({ error: "Insufficient permissions." });
    next();
  };
}
