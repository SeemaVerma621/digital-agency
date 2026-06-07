import React from 'react'
import { motion } from 'motion/react'
const ServicesCard = ({service, index}) => {
  return (
    <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.4, delay:index * 1}} viewport={{once:true}}
    className='m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:shadow-white'>
    <div key={index} className='bg-gray-100 flex items-center gap-4 p-2 w-[350px] sm:w-[450px] h-[120px] text-gray-700 rounded-xl  cursor-pointer dark:bg-gray-700 dark:text-white hover:bg-gray-400'>
      <img src={service.icon} className='rounded-full shadow-2xl bg-white dark:bg-blue-950 dark:border-5 border-gray-600'/>
      <div>
      <h2>{service.title}</h2>
      <p>{service.desc}</p>
      </div>
    </div>
    </motion.div>
  )
}

export default ServicesCard
