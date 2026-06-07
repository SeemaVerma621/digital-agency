import { Link } from 'react-router-dom'
import assets from '../assets/assets'
import { SunMoon} from 'lucide-react'
import { useState } from 'react'
import ThemeToggleBtn from './ThemeToggleBtn'
import Navigation from './Navigation'
import { easeOut, motion } from 'motion/react'
const Navbar = ({theme, setTheme}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const textColor = theme === 'dark' ? "text-white" : "text-black"
  return (
    <motion.div initial={{opacity:0, y: -50}} animate={{opacity:1, y:0}} transition={{duration:0.6, ease:easeOut}} className='dark:bg-black relative Navbar flex items-center justify-between px-10 py-5 z-10'>
      <img src={theme ==='dark' ? assets.DigitaldarkLogo : assets.DigitalLogo} alt='img'/>
    <div className={`flex gap-5 p-4 text-gray-700 dark:text-white sm:text-sm ${!sidebarOpen ? 'max-sm:translate-x-full' : 'max-sm:translate-x-0'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:pt-20 flex sm:items-center max-sm:bg-blue-800 max-sm:text-white gap-5 transition-all`}>
      <img src={assets.close_icon} className='w-5 absolute top-4 right-4 sm:hidden' onClick={()=>setSidebarOpen(false)}/>
      <Navigation sidebarOpen={setSidebarOpen} setSidebarOpen={setSidebarOpen} textColor={textColor}/>
    </div>
    <div className='flex items-center gap-2 sm:gap-4'>
      <ThemeToggleBtn theme={theme} setTheme={setTheme}/>
      <img src={theme==='dark' ? assets.menu_icon_dark : assets.menu_icon} alt='menuicon' onClick={()=>setSidebarOpen(true)} className='w-8 sm:hidden'/>
   
    <button className='bg-blue-700 px-5 p-1 rounded-full text-white max-sm:hidden flex items-center gap-2 cursor-pointer hover:scale-103 transition-all'>connect</button>
    </div>
    </motion.div>
  )
} 

export default Navbar
