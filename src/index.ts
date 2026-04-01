import express, { type Express, type Request, type Response } from "express"
import { PrismaClient } from "@prisma/client"
import rootRouter from "./routes/index.js"
import { PORT } from "./secrets.js"
import { errorMiddleware } from "./middlewares/error.js"

const app: Express = express()

app.use(express.json())

app.use("/api", rootRouter)

export const prismaClient = new PrismaClient({ log: ["query"] })

app.use(errorMiddleware)


app.listen(PORT, () => console.log("App working"))