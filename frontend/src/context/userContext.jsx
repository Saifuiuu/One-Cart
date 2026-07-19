import React, { createContext } from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { authDataContext } from './authContext'
import axios from 'axios'
import { useEffect } from 'react'

 export  const userDataContext= createContext()

const UserContext = ({children}) => {
let [userData,setUserData]=useState(null)
let {serverURL}=useContext(authDataContext)
const getUser=async()=>{
    
    try {
        let response= await axios.get(serverURL+'/api/user/getcurrentuser',{withCredentials:true})
        
        setUserData(response.data)
        console.log(response.data)
    
    
    } 
        catch (error) {
            setUserData(null)
  console.log(error);
  console.log(error.response);
  console.log(error.response?.status);
  console.log(error.response?.data);
}
    
    
}

useEffect(()=>{
        getUser()
    },[])




let value={
    userData,
    setUserData,
    serverURL,
    getUser,
}

  return (
    <>
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
   </>
  )
}

export default UserContext
