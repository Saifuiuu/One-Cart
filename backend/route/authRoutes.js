import express from "express"
import { login, logout, registeration } from "../controller/authController.js"

const authRoutes=express.Router()

authRoutes.post('/registration',registeration)
authRoutes.post('/login',login)
authRoutes.get('/logout',logout)
export default authRoutes