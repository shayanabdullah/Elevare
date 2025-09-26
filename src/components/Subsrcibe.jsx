import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'
const Subsrcibe = () => {
    return (
        <motion.section

            className='sm:px-3 md:px-0 py-18' id='newsletter'>
            <motion.div
                variants={fadeIn('up', 0.2)}
                initial="hidden"
                whileInView="show"
                className="bg-blue-600 sm:rounded-2xl overflow-hidden max-w-6xl mx-auto">

                <div className="relative md:px-16 px-6 py-16 md:py-24 ">


                    <motion.div variants={fadeIn('left', 0.4)} className="absolute top-0 right-0 h-full bg-blue-700 clip-path-slant w-1/2">

                    </motion.div>


                    <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 text-white sub">

                        {/* left content */}
                        <motion.div  variants={fadeIn('right', 0.5)} className="max-w-lg text-center md:text-left">
                            <motion.h2 variants={textVariant(0.3)} className='text-3xl md:text-4xl font-medium mb-4'>Subscribe newsletter</motion.h2>
                            <motion.p  variants={fadeIn('up', 0.6)}  className='text-blue-100 text-sm sm:text-base '>Be the first to know about new features, updates, and special offers—subscribe today</motion.p>
                        </motion.div>

                        {/* email form */}
                        <motion.div variants={fadeIn('left', 0.5)} className="w-full md:w-auto">
                            <motion.div  variants={fadeIn('up', 0.6)} className="flex flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-center">
                                <motion.input 
                                variants={fadeIn('right', 0.7)}
                                type="email" 
                                placeholder='Enter your email address' 
                                className='w-auto md:w-80 px-4 sm:px-6 py-3 sm:py-4 bg-white rounded-xl text-gray-600 sm:rounded-l-xl sm:rounded-r-none focus:outline-0 focus:ring-2 focus:ring-green-500' />


                                <motion.button 
                                variants={fadeIn('left', 0.7)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className='w-full sm:w-auto bg-green-500 text-white cursor-pointer px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-r-xl sm:rounded-l-none flex items-center justify-center gap-2 hover:bg-green-600 transition-colors group'>
                                    <span>Discover</span>
                                    <FaArrowRightLong className='pt-[2px] group-hover:translate-x-[5px] transition-all' />
                                </motion.button>


                            </motion.div>
                        </motion.div>
                    </div>
                </div>

            </motion.div>
        </motion.section>
    )
}

export default Subsrcibe