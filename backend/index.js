import express from "express"

import dotnev from "dotenv"
import { connectDb } from "./config/db.js"
import cookieParser from "cookie-parser"
import authRoutes from "./route/authRoutes.js"
import cors from "cors"
dotnev.config()
let port=process.env.PORT

const app=express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use("/api/auth",authRoutes)


app.listen(port,async()=>{
   await connectDb()
    console.log(`server is running on port ${port}`)
});



