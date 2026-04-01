import { type NextFunction, type Request, type Response } from "express"
import { prismaClient } from "../index.js"
import { AppointmentStatus, Prisma } from "@prisma/client";

type AuthRequest = Request & { user?: { id: string } }

export const bookAppointment = async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const { date } = (req.body ?? {}) as { date?: string };
    
    if (!date) return res.status(400).json({ message: "date is required" });

    const dt = new Date(date);
    if (Number.isNaN(dt.getTime())) {
        return res.status(400).json({ message: "date must be a valid ISO datetime" });
    }

    const donor = await prismaClient.donor.findUnique({ where: { userId } });
    if (!donor) return res.status(404).json({ message: "Donor not found!" });
    console.log("book appointment checking ...", donor)

    const appointment = await prismaClient.appointment.create({
        data: {
            donorId: donor.userId,
            date: dt,
            status: AppointmentStatus.SCHEDULED,
        },
    });

    return res.status(201).json({ message: "Appointment booked successfully", appointment });
};

export const getAppointmentHistory = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });
        const donor = await prismaClient.donor.findUnique({
            where: { userId }
        })
        if (!donor) {
            return res.status(404).json({
                message: "Donor not found!"
            })
        }
        const appointments = await prismaClient.appointment.findMany({
            where: { donorId: donor?.id }, orderBy: { date: "desc" }
        })
        res.json(appointments)
    } catch (error) {
        next(error)
    }
}

export const getDonorProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id
        if (!userId) return res.status(401).json({ message: "Unauthorized" });
        const donor = await prismaClient.donor.findUnique({
            where: {
                userId
            },
            include: {
                user: true
            }
        })
        if (!donor) {
            return res.status(404).json({
                message: "Donor profile not found"
            })
        }
        res.json(donor)
    } catch (error) {
        next(error)
    }
}

export const createDonorProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id
        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }
        const { name, phone, bloodGroup, dateOfBirth, address } = req.body
        const donor = await prismaClient.donor.create({
            data: {
                userId,
                name, phone, bloodGroup, address
            }
        })
        res.status(201).json({
            message: "Donor profile created successfully", donor
        })
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return res.status(400).json({
                message: "Donor profile already exists"
            })
        }
        next(error)
    }
}

export const getDonationHistory = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const donations = await prismaClient.donation.findMany({
            where: {
                donorId: userId
            },
            orderBy: {
                date: "desc"
            }
        })

        res.json(donations)

    } catch (error) {
        next(error)
    }
}