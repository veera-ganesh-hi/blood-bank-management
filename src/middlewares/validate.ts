import type { ZodSchema } from "zod"
import { type NextFunction, type Request, type Response } from "express"


export const validate = (schema: ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body)
            next()
        } catch (err: any) {
            res.status(400).json(err.errors)
        }
    }
}