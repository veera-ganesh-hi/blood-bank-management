import { type NextFunction, type Request, type Response } from "express"
import { prismaClient } from "../index.js"
import { Prisma, RequestStatus } from "@prisma/client"

type Params = {
    id: string
}


export const requestBlood = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id!
        const { bloodGroup, quantity, priority } = req.body
        const hospital = await prismaClient.hospital.findUnique({
            where: { userId }
        })
        console.log("Hospital checking....", userId, hospital)
        if (!hospital) {
            return res.status(404).json({
                message: "Hospital profile not found"
            })
        }
        const request = await prismaClient.bloodRequest.create({
            data: {
                hospitalId: hospital?.id,
                bloodGroup,
                quantity,
                status: RequestStatus.PENDING,
                priority,
            }
        })
        res.json(request)
    } catch (error) {
        next(error)
    }

}


export const createHospitalProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id!
        const { hospitalName, licenseId, address, city, state, contactPerson, phone } = req.body
        const profile = await prismaClient.hospital.create({
            data: {
                userId, hospitalName, licenseId, address, city, state, contactPerson, phone
            }
        })
        res.status(201).json(profile)
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return res.status(400).json({
                message: "Hospital profile already exists"
            })
        }
        next(error)
    }
}

export const getRequestHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id!
        const hospital = await prismaClient.hospital.findUnique({
            where: { userId }
        })
        if (!hospital) {
            return res.status(404).json({
                message: "Hospital profile not found"
            })
        }
        const requests = await prismaClient.bloodRequest.findMany({
            where: {
                hospitalId: hospital?.id
            },
            orderBy: {
                createdAt: "desc"
            }
        })
        res.json(requests)
    } catch (error) {
        next(error)
    }
}

export const approveBloodRequest = async (req: Request<Params>, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const request = await prismaClient.bloodRequest.update({
            where: {
                id: id
            },
            data: {
                status: "APPROVED"
            }
        })
        res.json({
            message: "Request is approved",
            request
        })
    } catch (error) {
        next(error)
    }
}