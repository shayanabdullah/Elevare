import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import monitor from "../assets/monitor-card.webp"
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'
const Monitor = () => {
  return (
        <motion.section
        variants={fadeIn('up', 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        >
             <div className="container px-4 py-12">
                 <div className='flex flex-col md:flex-row items-center justify-between md:gap-24 gap-12'>

                     {/* left section - content */}

                     <motion.div 
                     variants={fadeIn('right', 0.3)}
                     className="left md:w-1/2">
                         <motion.span
                         variants={fadeIn('up', 0.4)}
                         className='text-emerald-500 font-semibold'>MONITOR</motion.span>
                         <motion.h2
                         variants={textVariant(0.5)}
                         className='text-3xl md:text-4xl text-navy-900 mt-4 mb-6 font-bold leading-[120%]'>Introducing best mobile carousels</motion.h2>
                         <motion.p
                         variants={fadeIn('up', 0.6)}
                         className='text-gray-600 mb-8 font-normal leading-[160%]'>Before the ship is really back. Round, round, all around the world.
                            <br /> Round, all around the world. Round, all around the world. Round, <br /> all around the world.</motion.p>
                         <a href="#" className='text-blue-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all text-lg '>Learn more about monitoring <FaArrowRightLong/></a>
                     </motion.div>
               
 
 
 
                     {/* left section  */}

                     <motion.div
                     variants={fadeIn('left', 0.3)}
                     className="right md:w-1/2">
                     <motion.div variants={fadeIn('up', 0.4)}  className='p-4'>
                     <motion.img
                     variants={fadeIn('up', 0.5)}
                     src={monitor} alt="Moniter card"  className='w-full h-auto hover:scale-[1.02] transition-all' />
                     </motion.div>
                     </motion.div>
                     
                 </div>
             </div>
        </motion.section>
  )
}

export default Monitor