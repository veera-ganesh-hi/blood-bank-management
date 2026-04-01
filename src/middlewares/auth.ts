
import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "../secrets.js";

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization
    console.log("toke checking....", token)
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        if (typeof decoded === "string") return res.status(401).json({ message: "Unauthorized" });

        req.user = decoded as JwtPayload & { id: string; role?: string };
        return next();
    } catch {
        return res.status(401).json({ message: "Unauthorized" });
    }
};

export default authMiddleware;
