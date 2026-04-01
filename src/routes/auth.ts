import { Router } from "express"
import { validate } from "../middlewares/validate.js"
import { loginSchema, registerSchema } from "../validators/auth.js"
import { login, register } from "../controllers/auth.js"

const authRoutes: Router = Router()

authRoutes.post('/register', validate(registerSchema), register)
authRoutes.post('/login', validate(loginSchema), login)

export default authRoutes