import React from 'react'
import { Link } from 'react-router-dom'
const Navigation = ({sidebarOpen, setSidebarOpen, textColor}) => {
  return (
    <div className='flex flex-col sm:flex-row md:flex-row justify-center gap-5 w-[300px] z-10'>
      <Link to="/" onClick={()=>setSidebarOpen(false)} className={`hover:border-b-2 border-blue-700 ${textColor}`}>Home</Link>
      <Link to="/ourwork" onClick={()=>setSidebarOpen(false)} className={`hover:border-b-2 border-blue-700 ${textColor}`}>Our Work</Link>
       <Link to="/services" onClick={()=>setSidebarOpen(false)} className={`hover:border-b-2 border-blue-700 ${textColor}`}>Services</Link>
        <Link to="/contact" onClick={()=>setSidebarOpen(false)} className={`hover:border-b-2 border-blue-700 ${textColor}`}>Contact</Link>
    </div>
  )
}

export default Navigation
