import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServicesCard from './ServicesCard'
import { motion } from 'motion/react'

const ServicesSec = () => {
    const serviceData = [
        {
        title : 'Advertising',
        desc : 'loremipsi10',
        icon : assets.ads_icon
    },
        {
                title : 'Content Marketing',
                desc : 'loremipsi10',
                icon : assets.marketing_icon
            },
        {
                title : 'Content Writing',
                desc : 'loremipsi10',
                icon : assets.content_icon
            },
        {
                title : 'Social Media',
                desc : 'loremipsi10',
                icon : assets.social_icon
            }
        ]
  return (
    <motion.div initial='hidden' whileInView='visible' transition={{staggerChildren:0.2}} viewport={{once:true}} id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white'>
      <img src={assets.bgImage2} alt='' className='absolute -top-110 -left-70 -z-1 dark:hidden'/>
      <Title title='How can I help?' desc='from strtegy to execution, we craft digital'/>
      <div className='flex flex-col md:grid grid-cols-2'>
      {serviceData.map((service, index)=>{
        return <ServicesCard key={index} index={index} service={service}/>
      })}
    </div>
    </motion.div>
  )
}

export default ServicesSec
