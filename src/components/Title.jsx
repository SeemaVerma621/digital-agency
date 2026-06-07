import { motion } from 'motion/react'
const Title = ({title, desc}) => {
  return (
    <div id="our-work" className="flex items-center flex-col mb-2 pt-20">
      <motion.h2 initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} viewport={{once:true}}
      className="text-3xl sm:text-5xl font-bold dark:text-white">{title}</motion.h2>
      <motion.p initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay:0.5}} viewport={{once:true}}
      className="max-w-lg text-center text-gray-500 dark:text-white mb-6 dark:text-white">{desc}</motion.p>
    </div>
  )
}

export default Title
