import { Router } from "express"
import authMiddleware from "../middlewares/auth.js"
import { authorizeRoles } from "../middlewares/role.js"
import { addDonation, approveRequest, getAllRequesrs, getBloodStock, getDonors, getHospitals } from "../controllers/admin.js"

const adminRoutes: Router = Router()

adminRoutes.post('/requests/:id/approve', authMiddleware, authorizeRoles("ADMIN"), approveRequest)
adminRoutes.get('/donors', authMiddleware, authorizeRoles("ADMIN"), getDonors)
adminRoutes.get('/hospitals', authMiddleware, authorizeRoles("ADMIN"), getHospitals)
adminRoutes.get('/blood-stock', authMiddleware, authorizeRoles("ADMIN"), getBloodStock)
adminRoutes.post("/donation", authMiddleware, authorizeRoles("ADMIN"), addDonation)
adminRoutes.get("/requests", authMiddleware, authorizeRoles("ADMIN"), getAllRequesrs)


export default adminRoutes