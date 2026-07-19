import React, { useContext, useState } from 'react'
import logo from "../assets/logo.png"
import google from "../assets/google.jfif"
import { useNavigate } from 'react-router-dom'
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeSharp } from "react-icons/io5";
import { authDataContext } from '../context/authContext';
import {signInWithPopup} from "firebase/auth"
import axios from "axios"
import { provider,auth } from '../utils/Firebase';
import { userDataContext } from '../context/userContext';
const Registration = () => {
let {serverURL}=useContext(authDataContext)

let navigate=useNavigate()

let [show,setShow]=useState(false)

let [name,setName]=useState("")
let [email,setEmail]=useState("")
let [password,setPassword]=useState("")
let {getUser}=useContext(userDataContext)
const handleSignup=async(e)=>{

    e.preventDefault()
console.log(serverURL)
    try {

        const result=await axios.post(serverURL + '/api/auth/registration'
            ,{name,email,password },{withCredentials:true})

           await getUser()
            navigate('/')
    } catch (error) {
        console.log("error while registering:",error)
    }
}


const googleSignup=async ()=>{
    try {
        const response=await signInWithPopup(auth,provider)
        let user=response.user
        let name=user.displayName
        let email=user.email

        let result= await axios.post(serverURL+'/api/auth/googleLogin',{name,email},
            {withCredentials:true})
        
        console.log(result.data)
      

        await  getUser()
        navigate('/')
 
    } catch (error) {
        console.log("error while signup with google:",error)
    }
}


  return (
    <div className='w-screen min-h-screen bg-gradient-to-l  from-[#141414] to-[#0c2025]
     text-[white] flex flex-col items-center justify-start '>
        <div className='w-[100%] h-[80px] flex items-center  justify-start 
        px-[30px] gap-[10px] cursor-pointer'
        onClick={()=>navigate('/')}
        >
            <img className='w-[40px]' src={logo} alt="" />
            <h1 className='text-[22px] font-sans'>One Cart</h1>
        </div>
      
        <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px] '>
            <span className='text-[25px] font-semibold'>Registration Page</span>
            <span className='text-[16px]'>WellCome to OneCart , Place your Order</span>
        </div>
<div className='max-w-[600px] w-[90%] min-h-[420px] pt-2 bg-[#00000025] border-[1px] border-[#96969635] 
backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center'>

    <form action="" className='w-[90%] p-8 flex flex-col items-center' onSubmit={handleSignup}>

<div className='w-[90%] h-[50px] bg-[#42656cae] rounded-lg shadow-lg flex items-center justify-center gap-[10px] py-[10px] cursor-pointer mb-3'
onClick={googleSignup}>
    <img className='w-[30px] h-[30px]   object-cover  rounded-full ' src={google} alt="" /> Registration with Google
</div>


<div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'><div className='w-[40%] h-[1px] bg-[#96969635]'></div>OR
<div className='w-[40%] h-[1px] bg-[#96969635]'></div></div>

<div className='w-[90%] my-6 flex flex-col items-center justify-center gap-4 relative'>
<input type="text"
className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7]
px-[20px] font-semibold' placeholder='Username' required
onChange={(e)=>setName(e.target.value)} value={name} />
<input type="text"
className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7]
px-[20px] font-semibold' placeholder='email' required 
onChange={(e)=>setEmail(e.target.value)} value={email}/>
<input type={show?'Text':'password'}
className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7]
px-[20px] font-semibold' placeholder='Password' required onChange={(e)=>setPassword(e.target.value)} value={password} />

{!show &&<IoEyeOutline className='w-[20px] absolute right-[5%] bottom-[44%] cursor-pointer'
onClick={()=>setShow(prev=>!prev)} /> 
}

{show &&<IoEyeSharp  className='w-[20px] absolute right-[5%] bottom-[44%] cursor-pointer'
onClick={()=>setShow(prev=>!prev)} /> 
}



<button className='w-[100%] h-[50px] rounded-lg bg-[#6060f5] font-semibold flex items-center justify-center'>
Create Account
</button>

<p className='text-20px flex gap-[10px] cursor-pointer' 
onClick={()=>navigate("/login")}>Already have Account ? <span className='text-blue-500'>Login</span></p>
</div>


    </form>

</div>

    </div>
  )
}

export default Registration
