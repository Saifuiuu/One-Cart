import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Registration from './pages/Registration'
import Login from './pages/Login'
import Home from './pages/Home'

const App = () => {
  return (
   <Routes>
<Route path='/signup' element={<Registration/>}/>
<Route path='/login' element={<Login/>}/>
<Route path='/' element={<Home/>}/>
   </Routes>
  )
}

export default App
