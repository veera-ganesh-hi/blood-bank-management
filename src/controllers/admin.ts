import { type NextFunction, type Request, type Response } from "express"
import { prismaClient } from "../index.js"
import { Prisma } from "@prisma/client"

type Params = {
    id: string
}

export const approveRequest = async (req: Request<Params>, res: Response) => {
    const id = req.params.id

    await prismaClient.$transaction(async (t: any) => {
        const request = await prismaClient.bloodRequest.findUnique({
            where: { id }
        })
        if (!request) throw new Error("Request not found");

        const stock = await t.bloodStock.findUnique({
            where: {
                bloodGroup: request.bloodGroup
            }
        })

        if (stock!.availableUnits < request.quantity) {
            throw new Error("Insuffiecient stock")
        }

        await t.bloodStock.update({
            where: {
                bloodGroup: request.bloodGroup
            },
            data: {
                availableUnits: {
                    decrement: request.quantity
                }
            }
        })

        await t.bloodRequest.update({
            where: { id },
            data: { status: "APPROVED" }
        })
    })
    res.json({ message: "Request Approved" })
}

export const getDonors = async (req: Request, res: Response) => {
    try {
        const donors = await prismaClient.user.findMany({
            where: { role: "DONOR" }
        })
        res.status(200).json({
            donors
        })
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch donors"
        })
    }
}

export const getHospitals = async (req: Request, res: Response) => {
    try {
        const hospitals = await prismaClient.user.findMany({
            where: { role: "HOSPITAL" }
        })
        res.status(200).json({
            hospitals
        })
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch hospitals"
        })
    }
}

export const getBloodStock = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const stock = await prismaClient.bloodStock.findMany({
            orderBy: {
                bloodGroup: "asc"
            }
        })
        res.json(stock)
    } catch (error) {
        next(error)
    }
}

// export const addDonation = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//         const { donorId } = req.body
//         console.log("Donor checking...",donorId)
//         const donation = await prismaClient.donation.create({
//             data: {
//                 donorId, date: new Date(), status: "COMPLETED"
//             }
//         })
//         res.status(201).json({
//             message: "Donation recorded successfully", donation
//         })
//     } catch (error) {
//         next(error)
//     }
// }

export const addDonation = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { appointmentId, units, status } = req.body

        const appointment = await prismaClient.appointment.findUnique({
            where: { id: appointmentId },
            include: { donor: true }
        })


        if (!appointment) return res.status(400).json({ message: "Appointment not found" });

        const donation = await prismaClient.donation.create({
            data: {
                donorId: appointment.donorId,
                appointmentId: appointment.id,
                bloodGroup: appointment?.donor?.bloodGroup,
                units,
                date: new Date(),
                status
            },
        });

        await prismaClient.appointment.update({
            where: { id: appointmentId },
            data: {
                status: "COMPLETED"
            }
        })

        return res.status(201).json({ message: "Donation recorded", donation });
    } catch (e) {
        next(e);
    }
};

export const getAllRequesrs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const status = req.query.status as string | undefined;

        const requests = await prismaClient.appointment.findMany({
            where: status ? { status } : {},
            orderBy: { id: "desc" },
        });

        return res.status(200).json({ count: requests.length, requests });
    } catch (e) {
        next(e);
    }
};