import React from 'react'
import logo from "../assets/logo.png"
import { CiSearch } from "react-icons/ci";
import { FaUserCircle } from "react-icons/fa";
import { IoCart } from "react-icons/io5";
import { RiSearch2Fill } from "react-icons/ri";
import { useContext } from 'react';
import { userDataContext } from '../context/userContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { MdCollections } from "react-icons/md";
import { MdPermContactCalendar } from "react-icons/md";

import { IoIosHome } from "react-icons/io";



import axios from 'axios'
const Navbar = () => {

    let {userData,serverURL,setUserData}=useContext(userDataContext)
    let[showsearch,setShowsearch]=useState(false)
    let [showProfile,setShowProfile]=useState(false)
 
    const navigate=useNavigate()



    const handleLogout=async ()=>{


        try {
            let result= await axios.get(serverURL+"/api/auth/logout",{withCredentials:true})
            setShowProfile(false)
            setUserData(null)
            navigate('/login')
            console.log(result)
       
        } catch (error) {
            console.log("error while logout : ",error)
        }
    }

  return (
    <div className='w-[100vw] h-[70px] fixed top-0 flex items-center justify-between
    bg-[#ecfafec] px-[30px] shadow-md shadow-black'>
      

<div className='w-[30%] flex items-center justify-start gap-[10px]'>
    <img src={logo} alt="" className='w-[30px]' />
<h1 className='text-3xl text-white'>OneCart</h1></div>


<div className='w-[40] hidden md:flex'> 
    <ul className='flex items-center justify-center gap-[19px] text-white '>
<li className='text-[15px]   hover:bg-slate-500 cursor-pointer bg-[#000000c9] 
py-[10px] px-[20px] rounded-2xl'>Home</li>
<li className='text-[15px] rounded-2xl  hover:bg-slate-500 cursor-pointer bg-[#000000c9] 
py-[10px] px-[20px] rounded-2xl'>About</li>
<li className='text-[15px]   hover:bg-slate-500 cursor-pointer bg-[#000000c9] 
py-[10px] px-[20px] rounded-2xl'>Collection</li>
<li className='text-[15px]   hover:bg-slate-500 cursor-pointer bg-[#000000c9] 
py-[10px] px-[20px] rounded-2xl'>Contacts</li>
</ul>
</div>
<div className='w-[30%] flex item-center justify-end gap-5 '>
    {!showsearch && <CiSearch 
className='w-[30px] h-[30px] cursor-pointer text-[#000000]' 

onClick={()=>setShowsearch(prev=>!prev)}
/>}
{showsearch && 
<RiSearch2Fill 
className='w-[30px] h-[30px] cursor-pointer text-[#000000]'

onClick={()=>setShowsearch(prev=>!prev)}/> 
}


{!userData && (
<FaUserCircle className='w-[28px] h-[28px] cursor-pointer text-[#000000]'
 />)}

{userData && (
<div className='w-[30px] h-[30px] cursor-pointer flex justify-center item-center rounded-full bg-black
text-white cursor-pointer ' onClick={()=>setShowProfile(prev=>!prev)}>
    {userData?.name.slice(0,1)}</div>)
    }

<IoCart  className='w-[30px] h-[30px] cursor-pointer text-[#000000] hidden md:block'/>
<p className='absolute w-[18px] h-[18px] flex item-center justify-center rounded-full
 text-white cursor-pointer bg-black text-[9px] top-[10px] right-[23px] px-[5px] py-[3px]  hidden md:block'>10</p>
</div>


{showsearch && <div className='w-[100%] h-[80px] bg-[#d8f6f9dd] absolute top-[100%] left-0 right-0 flex items-center justify-center'>

<input type="text" className='
w-[50%] h-[60%] bg-[#233533] rounded-[30px] px-[50px] 
placeholder:text-white text-[white]
text-[18px]'
placeholder='Search here' />

</div>}

{ showProfile &&
<div className=' absolute w-45 bg-black border border-white
h-[180px] right-4 top-20 rounded-md flex  '>
    
<ul className='w-[100%] flex flex-col items-start justify-around pb-2 text-white  gap-2 text-amber-100'>
  {!userData && <li className='cursor-pointer w-[100%] px-5 hover:bg-[#2f2f2f]'
    onClick={()=>{navigate('/login');setShowProfile(false)}}>Login</li>}
  {userData && <li className='cursor-pointer w-[100%] px-5  hover:bg-[#2f2f2f]' onClick={()=>handleLogout()}>Logout</li>}
    <li className='cursor-pointer w-[100%] px-5  hover:bg-[#2f2f2f]'>Orders</li>
    <li className='cursor-pointer w-[100%] px-5  hover:bg-[#2f2f2f]'>About</li>
</ul>

</div>
}


               <div className='w-screen h-20 bg-black fixed flex items-center justify-center text-white bottom-0 left-0 gap-6 md:hidden' >

                <button className='flex items-center justify-center flex-col gap-1 '>
                    <IoIosHome className='w-5 h-5' />
                    Home</button>
                <button className='flex items-center justify-center flex-col gap-1 '>
                    <FaShoppingCart className='w-5 h-5'/>
                    Cart</button>
                <button className='flex items-center justify-center flex-col gap-1 '>
                    <MdCollections className='w-5 h-5' />
                    Collection</button>
                <button className='flex items-center justify-center flex-col gap-1'>
                   <MdPermContactCalendar  className='w-5 h-5' />
                    Contact</button>
               
               </div>

    </div>
  )
}

export default Navbar
