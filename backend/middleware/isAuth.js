
import jwt from "jsonwebtoken"

const isAuth=async(req,res,next)=>{

try {
    let {token}=req.cookies

if(!token){
    return res.status(400).json({messsage:"User dont have token"})
}

 let verifiedToken= jwt.verify(token,process.env.JWT_SECRET)

 if(!verifiedToken){
    return res.status(400).json({messsage:"User dont have valid  token"})
 }

 req.userId=verifiedToken.userid
 next()

} catch (error) {
    console.log("error in isAuth:",error)
    return res.status(500).json({messsage:"Error in isAuth"})
}



}
export default isAuth