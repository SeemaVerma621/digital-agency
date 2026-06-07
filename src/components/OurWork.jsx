import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from 'motion/react'
const OurWork = () => {
    const workData = [
        {
        img: assets.work_mobile_app,
        title:'Mobile App Marketig',
        desc:'Mobile app marketing focuses on promoting an app to increase downloads and user engagement. It includes strategies like social media ads, app store optimization (ASO), influencer marketing, and user retention techniques.'
    },
    {
        img: assets.work_dashboard_management,
        title:'Dashboard Management',
        desc:'Dashboard management involves organizing and monitoring data through visual interfaces. It helps track performance, analyze metrics, and make better decisions using charts, graphs, and real-time updates.'
    },
    {
        img: assets.work_fitness_app,
        title:'Fitness App Promotion',
        desc:'Fitness app promotion aims to attract users by highlighting features like workouts, diet plans, and tracking tools. It uses social media campaigns, fitness influencers, and user reviews to build trust and increase downloads.'
    }]
  return (
    <div className='flex flex-col items-center gap-7 px-4 sm:px-12 text-gray-700 dark:text-white'>
      <Title title='Our Latest Work' desc='from stretegy to execution, we cant digital solution that moved your business forward'/>
      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>
        {workData.map((work, index)=>{
            return <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6, delay: index*0.2}}
            key={index} className='hover:scale-102 transition-all duration-500 cursor-pointer p-5'>
                <img src={work.img} className='w-full rounded-xl'/>
                <h2 className='mt-3 mb-2 text-lg font-semibold'>{work.title}</h2>
                <p className='text-sm'>{work.desc}</p>
            </motion.div>
        })}
      </div>
    </div>
  )
}

export default OurWork
