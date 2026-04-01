import { Router } from "express"
import authRoutes from "./auth.js"
import donorRoutes from "./donor.js"
import hospitalRoutes from "./hospital.js"
import adminRoutes from "./admin.js"

const rootRouter: Router = Router()

rootRouter.use('/auth', authRoutes)
rootRouter.use("/donor", donorRoutes)
rootRouter.use("/hospital", hospitalRoutes)
rootRouter.use("/admin", adminRoutes)

export default rootRouter