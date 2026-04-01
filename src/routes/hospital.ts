import { Router } from "express"
import authMiddleware from "../middlewares/auth.js"
import { authorizeRoles } from "../middlewares/role.js"
import { approveBloodRequest, createHospitalProfile, getRequestHistory, requestBlood } from "../controllers/hospital.js"

const hospitalRoutes: Router = Router()

hospitalRoutes.post('/request', authMiddleware, authorizeRoles("HOSPITAL"), requestBlood)
hospitalRoutes.get('/requests', authMiddleware, authorizeRoles("HOSPITAL"), getRequestHistory)
hospitalRoutes.patch('/requests/:id', authMiddleware, authorizeRoles("HOSPITAL"), approveBloodRequest)
hospitalRoutes.post('/profile', authMiddleware, authorizeRoles("HOSPITAL"), createHospitalProfile)


export default hospitalRoutes