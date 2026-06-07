import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import {motion } from 'motion/react'

const ContactUs = () => {

  const onSubmit = async(event) =>{
   event.preventDefault()
   const formData = new FormData(event.target)
   formData.append("access_key", "d48a043e-27c6-4f6a-b18c-4215686d8de9")

   try {
    const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body : formData
   });

 const data = await response.json()
   if(data.success){
    toast.success("thank you for your submission")
    event.target.reset()
   }else{
    toast.error(data.message)
   }
   }
   catch(error){
toast.error(data.message)
   }

 
   
   
  }
  return (
    <motion.div initial='hidden' whileInView="visible" transition={{staggerChildren:0.2}} viewport={{once:true}}
    id='contactUs' className='flex flex-col items-center gap-7 px-10 sm:px-4 text-gray-700 dark:text-white'> 
      <Title title='Reach out to us' desc='from stretegy to execution, we cant digital solution that moved your business forward'/>
      <motion.form initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay:0.5}} viewport={{once:true}}
      onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 max-w-2xl w-full'>
        <div>
            <p className='mb-2 text-sm font-medium'>Your Name</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                <img src={assets.person_icon} alt='person-icon'/>
                <input type='text' name='name' placeholder='Enter Your Name' className='w-full p-3 text-sm outline-none' required/>
            </div>
        </div>

         <div>
            <p className='mb-2 text-sm font-medium'>Your Email ID</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                <img src={assets.email_icon} alt='person-icon'/>
                <input type='email' name='email' placeholder='Enter Your Email' className='w-full p-3 text-sm outline-none'  required/>
            </div>
        </div>
 
         <div className='sm:col-span-2'>
            <p className='mb-2 text-sm font-medium'>Message</p>
                <textarea type='text' name='message' placeholder='Enter Your Message' rows={8} className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300'/>
           </div>

        <button type='submit' className='w-max flex gap-2 bg-primary text-white rounded-full cursor-pointer hover:scale-103 transition-all py-2 px-7'>
            Submit <img src={assets.arrow_icon}/></button>
      </motion.form>
   
    </motion.div>
  )
}

export default ContactUs
