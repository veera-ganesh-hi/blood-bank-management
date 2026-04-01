import type { NextFunction, Request, Response } from "express";
import type { HttpException } from "../exceptions/root.js";

export const errorMiddleware = (error: HttpException, req: Request, res: Response, next: NextFunction) => {
    res.status(error.status || 500).json({
        message: error.message || "Server Error",

    })
}