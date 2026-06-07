import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Homepage from './Pages/Homepage'
import Services from './Pages/Services'
import Contact from './Pages/Contact'
import OurWork from './components/OurWork'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme')? localStorage.getItem('theme') : 'light')
  
  return (
      <div className='dark:bg-black'>
      <Toaster/>
      
      <Navbar theme={theme} setTheme={setTheme}/>
      
      <Routes>
        <Route path='/' element={<Homepage/>} />
        <Route path='/services' element={<Services/>} />
        <Route path='/ourwork' element={<OurWork/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>

      <Footer theme={theme} setTheme={setTheme}/>
    </div>
  )
}

export default App
