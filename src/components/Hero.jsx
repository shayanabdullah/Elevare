import React from 'react'
import { FaRightLong } from 'react-icons/fa6'
import heroImg from '../assets/hero-image.png'
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'
const Hero = () => {
    return (
        <section id='home' className='container  flex flex-col md:flex-row md:justify-between justify-center md:pt-44 pt-36 pb-6 px-4 sm:px-6 lg:px-8 relative z-[55] mx-auto'>

            {/* gradient effect  */}
            <div className="absolute bottom-[-30%] -right-20 w-[500px] h-[500px] bg-gradient-to-tr  from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-30 md:block hidden"></div>

            {/* left column */}
            <div className='w-full md:w-[55%]  space-y-8'>
                {/* star badge */}
                <motion.div
                    variants={fadeIn('right', 0.2)}
                    initial='hidden'
                    whileInView='show'
                    viewport={{ once: true }}>
                    <div className="flex md:items-center md:gap-2 bg-gray-50 w-fit px-4 py-2 rounded-full hover:bg-gray-100 duration-300 cursor-pointer group ">
                        <span className='text-blue-600 group-hover:text-amber-300 group-hover:scale-110 duration-300'>★</span>
                        <span className='font-medium text-sm'> Jump start your growth</span>
                    </div>
                </motion.div>

                <motion.h1
                    variants={textVariant('0.3')}
                    initial='hidden'
                    whileInView='show'
                    viewport={{ once: true }}

                    className='text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight'>We boost the growth for <span className='text-blue-600 relative inline-block'  >Startup to Fortune 500 <span className='absolute left-0 bottom-0 w-full h-0.5 bg-blue-200/60'></span>
                    </span> Companies <span className='inline-block ml-2 animate-pulse'>⏰</span>

                </motion.h1>

                <motion.p
                    variants={fadeIn('up', 0.4)}
                    initial='hidden'
                    whileInView='show'
                    viewport={{ once: true }}

                    className='text-gray-600 text-lg md:text-xl max-w-xl '>Get the most accurate leads, sales people training and conversions, tools and more — all within the same one billing.
                </motion.p>




                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial='hidden'
                    whileInView='show'
                    viewport={{ once: true }}
                    className=" flex gap-3 max-w-md w-full ">
                    <input type="email" placeholder='Email address' className='flex-1 pr-10 pl-5 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 duration-300 w-full md:max-w-[400px] max-w-[300px]' />
                    <button className='bg-blue-600 px-8 text-white py-5 rounded-xl hover:bg-blue-700 duration-300 cursor-pointer hover:shadow-lg hover:shadow-blue-300 '><FaRightLong /></button>
                </motion.div>


            </div>

            {/* right column */}
            <motion.div
                variants={fadeIn('left', 0.5)}
                initial='hidden'
                whileInView='show'
                viewport={{ once: true }}
                className="w-full md:w-[45%] mt-16 md:mt-0 md:pl-12 px-5 sm:px-10 flex justify-center z-30">

                <div className="w-full  relative ">
                    <img src={heroImg} alt="hero-img" className='rounded-lg relative z-10 hover:scale-[1.02] lg:hover:scale-[1.04] duration-300 transition-transform ease-in-out' loading='lazy' />
                </div>
            </motion.div>


        </section>
    )
}

export default Hero