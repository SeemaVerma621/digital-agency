import React from 'react'
import assets from '../assets/assets'
import {motion } from 'motion/react'
const Footer = ({theme, setTheme}) => {
  return (
    <div className='bg-slate-50 p-10 dark:bg-gray-900 text-white mt-5'>
        <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.5, delay:0.5}} viewport={{once:true}} className='flex justify-between items-center lg:items-center max-lg:flex-col'>
            <div>
                <img src={theme==='dark'? assets.DigitaldarkLogo : assets.DigitalLogo} className='w-32 sm:w-44'/>
                <p className='max-w-md leading-5 mt-3 text-sm text-gray-500'>From Stretegy to execution, we craft digital solution that move your business forward</p>
            </div>
            <div>
                <h3 className='text-gray-500 pb-3'>Subscribe to Our Newsletter</h3>
                <div className='flex justify-between gap-3'>
                <input type='email' placeholder='Enter Your Email' className='w-full outline-none p-2 rounded border-2 border-gray-200'/>
                <button className='bg-[#5044E5] p-2 rounded text-white'>Subscribe</button>
                </div>
            </div>
      </motion.div>
      <hr className='my-5 text-gray-500 dark:border-gray-500'/>
        <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.5, delay:0.5}} viewport={{once:true}}
        className='flex flex-col gap-3 sm:flex-row gap-2 justify-between items-center lg:items-center sm:items-center'>
            <div>
                <p className='text-sm text-gray-500'>Developed By 2025 Seema Verma - All Right Reserved</p>
            </div>
            <div className='flex gap-4'>
                <img src={assets.facebook_icon} alt=''/>
                <img src={assets.twitter_icon} alt=''/>
                <img src={assets.instagram_icon} alt=''/>
                <img src={assets.linkedin_icon} alt=''/>
            </div>

        </motion.div>
    </div>
  )
}

export default Footer
