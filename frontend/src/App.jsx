import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Registration from './pages/Registration'
import Login from './pages/Login'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import { useContext } from 'react'
import { userDataContext } from './context/userContext'

const App = () => {
  let {userData}=useContext(userDataContext)
  console.log(userData)
  return (<>
{ userData &&
    <Navbar/>}
   <Routes>
<Route path='/signup' element={<Registration/>}/>
<Route path='/login' element={<Login/>}/>
<Route path='/' element={<Home/>}/>
   </Routes>
   </>
  )
}

export default App
