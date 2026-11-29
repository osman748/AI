import type { Request } from "express";
import type { UserRole } from "@prisma/client";

export interface AuthUser { id: string; email: string; role: UserRole; name: string; sessionVersion?: number }
export interface AuthRequest extends Request { user?: AuthUser }
