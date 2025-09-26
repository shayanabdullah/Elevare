import React from 'react'
import stats from "../assets/stats.webp"
import { FaArrowRightLong } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'
const ScheduleSection = () => {
    return (
        <motion.section
            variants={fadeIn('up', 0.2)}
            initial="hidden"
            whileInView="show"
            className='px-4 py-16 md:py-24'>
            <div className="container">
                <div className='flex flex-col md:flex-row items-center justify-between md:gap-24 gap-12'>
                    {/* left section  */}
                    <motion.div
                        variants={fadeIn('right', 0.3)}
                        className="left md:w-1/2 pb-12 md:pb-0">
                        <motion.img
                            variants={fadeIn('up', 0.4)}
                            src={stats} alt="Statistics dashboard" loading='lazy' className='w-full h-auto hover:scale-[1.02] transition-all' />
                    </motion.div>



                    {/* right section  */}

                    <motion.div
                        variants={fadeIn('left', 0.3)}
                        className="right md:w-1/2 sm:text-center md:text-left">
                        <motion.span
                            variants={fadeIn('up', 0.4)}
                            className='text-orange-500 font-semibold'>SCHEDULE</motion.span>
                        <motion.h2
                            variants={textVariant(0.5)}
                            className='text-3xl lg:text-4xl text-navy-900 mt-4 mb-6 font-bold leading-[120%]'>Streamline Your Business With Smart Scheduling Solutions</motion.h2>
                        <motion.p
                            variants={fadeIn('up', 0.6)}
                            className='text-gray-600 mb-8 font-normal leading-[160%]'>
                            Take control of your time and boost productivity with our intelligent scheduling system. Automate appointments, manage team availability, and deliver exceptional customer experiences through seamless calendar management.
                        </motion.p>
                        <div className="sm:flex items-center justify-center md:justify-start">
                            <motion.a
                                variants={fadeIn('up', 0.7)}
                                href="#" className='text-blue-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all text-lg '>
                                Explore scheduling feature
                                <FaArrowRightLong />
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    )
}

export default ScheduleSection