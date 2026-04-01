import { type NextFunction, type Request, type Response } from "express"

export const authorizeRoles = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!roles.includes(req?.user?.role!)) {
            return res.status(403).json({ message: "Foredbidden" })
        }
        next()
    }
}