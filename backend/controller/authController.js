import { genToken } from "../config/token.js";
import User from "../model/userModel.js";
import validator from "validator"
import bcrypt from "bcryptjs"



export const registeration=async(req,res)=>{
    //taking cedential from reques
    try {
        const {name,email,password}=req.body;
        const existUser= await User.findOne({email})
        if(existUser){
            return res.status(400).json({Message:"user already exist with this email"})
        }

        if(!validator.isEmail(email)){
            return res.status(400).json({message:"Enter valid Email"})
        }
        if(password.length<8){
            return res.status(400).json({message:"Enter strong password"})
        }
//password hashing
        let hashpassword= await bcrypt.hash(password,10)
//creating user
        const user=await User.create({name,email,password:hashpassword})
//genreating token
        let token=await genToken(user._id)


        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            sameSite:"Strict",
            maxAge:7*24*60*60*1000
        })

        return res.status(201).json(user)
    } catch (error) {
        console.log("register error error:",error)
        return res.status(500).json({message:`register error ${error}`})
    }
}


export const login=async (req,res)=>{
    try {
        let{email,password}=req.body;
        let user=await User.findOne({email})
if(!user){
  return res.staus(404).json({message:"user not found"})
}
//hash and compere
let isMatch= await bcrypt.compare(password,user.password)

if(!isMatch){
    return res.status(400).json({message:"incorrect password"})
}

let token =await genToken(user._id)
res.cookie("token",token,{
    httpOnly:true,
    secure:false,
    sameSite:true,
    maxAge:7*24*60*60*1000
})


return res.status(201).json(user)
    } catch (error) {
        console.log(`error while login ${error}`)
    }
}


export const logout=async(req,res)=>{
    try {
        res.clearCookie("token")
        res.status(200).json({message:"Logout successfully!"})
    } catch (error) {
        console.log("Error while logging out :",error)
        res.status(500).json({message:"error while log out"})
    }
}


export const googleLogin=async(req,res)=>{
    try {
        let{name,email}=req.body
        let user= await User.findOne({email}) 

if(!user){
    user=await User.create({name,email})
}

let token=await genToken(user._id)

res.cookie("token",token,{
    httpOnly:true,
    secure:false,
    sameSite:"Strict",
    maxAge:7*24*60*60*1000

})
return res.status(201).json(user)

    } catch (error) {
        console.log("erroe while loging through google:",error)
        return res.status(500).json({message:"google login error"})
    }
}

