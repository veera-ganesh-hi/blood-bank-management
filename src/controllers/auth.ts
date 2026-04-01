import { type Request, type Response } from "express"
import bcypt from "bcrypt"
import jwt from "jsonwebtoken"
import { prismaClient } from "../index.js"
import { JWT_SECRET } from "../secrets.js"
import { Prisma } from "@prisma/client"


export const register = async (req: Request, res: Response) => {
    const { email, password, role } = req.body
    const hash = await bcypt.hash(password, 10)
    try {
        const user = await prismaClient.user.create({
            data: {
                email,
                password: hash,
                role
            }
        })
        res.status(201).json(user)
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return res.status(400).json({
                message: "Email already exists"
            })
        }
    }

}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body
    const user = await prismaClient.user.findUnique({
        where: { email }
    })
    console.log("Checking ......", user)
    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }
    const valid = await bcypt.compare(password, user.password)

    if (!valid) {
        return res.status(401).json({ message: "Invalid password" })
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        JWT_SECRET
    )
    res.json({ token, message: "Login successful" })
}