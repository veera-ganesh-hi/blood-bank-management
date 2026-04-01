import { Router } from "express"
import authMiddleware from "../middlewares/auth.js"
import { authorizeRoles } from "../middlewares/role.js"
import { bookAppointment, createDonorProfile, getAppointmentHistory, getDonationHistory, getDonorProfile } from "../controllers/donor.js"

const donorRoutes: Router = Router()

donorRoutes.post('/appointment', authMiddleware, authorizeRoles("DONOR"), bookAppointment)
donorRoutes.post('/profile', authMiddleware, authorizeRoles("DONOR"), createDonorProfile)
donorRoutes.get('/appointments', authMiddleware, authorizeRoles("DONOR"), getAppointmentHistory)
donorRoutes.get('/donations', authMiddleware, authorizeRoles("DONOR"), getDonationHistory)

export default donorRoutes