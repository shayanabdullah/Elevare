import React, { useState } from 'react'
import { motion } from 'motion/react';
import { fadeIn, textVariant } from '../utils/motion';

const PricingSection = () => {
    const [Productcount, setProductcount] = useState(1);
    // calculate product price based on product count
    const starterPrice = Math.round(4000 * (Productcount / 50))
    const Bussinesprice = Math.round(7500 * (Productcount / 50))
    return (
        <motion.section
            variants={fadeIn('up', 0.2)}
            initial="hidden"
            whileInView="show"
            className='px-4 py-24'>
            <div className="max-w-6xl mx-auto">
                {/* header */}
                <motion.h2
                variants={textVariant(0.3)}
                className='text-3xl md:text-4xl text-center font-bold mb-16'>Pricing</motion.h2>

                {/* pricing card */}

                <motion.div
                variants={fadeIn('up', 0.4)}
                className=' grid md:grid-cols-2 gap-8 mb-12'>


                    {/* starter plan */}
                    <motion.div
                    variants={fadeIn('right', 0.5)}
                    className="bg-white p-8 rounded-lg shadow-xl border border-gray-400">
                        <motion.h3 variants={fadeIn('up', 0.6)} className='text-xl text-gray-600 font-normal mb-4'>Starter</motion.h3>
                        <motion.p
                        variants={fadeIn('up', 0.7)}
                        className='text-3xl font-bold mb-6'>${starterPrice} /month</motion.p>
                    </motion.div>



                    {/* Business plan  */}
                    <motion.div
                    variants={fadeIn('left', 0.5)}
                    className="bg-white p-8 rounded-lg shadow-xl border border-gray-400">
                        <motion.h3
                        variants={fadeIn('up', 0.6)}
                        className='text-xl text-gray-600 font-normal mb-4'>Business</motion.h3>
                        <motion.p
                        variants={fadeIn('up', 0.7)}
                        className='text-3xl font-bold mb-6'>${Bussinesprice} /month</motion.p>
                    </motion.div>

                </motion.div>

                    {/* buttons */}
                <motion.div 
                variants={fadeIn('up', 0.8)}
                className="max-w-xl mx-auto">
                    <motion.p
                           variants={fadeIn('up', 0.9)}
                    className='text-center text-gray-600 mb-4'>{Productcount} Products</motion.p>
                    <motion.div 
                     variants={fadeIn('up', 1.0)}
                    className="relative px-4">
                        <div className="flex items-center gap-2">
                            <span className='text-xs sm:text-sm text-gray-600'>1</span>
                            <input
                                className='flex-1 h-2 bg-gray-200 rounded-lg cursor-pointer appearance-none'
                                type="range" min='1' max={50} value={Productcount} onChange={(e) => setProductcount(parseInt(e.target.value))} />
                            <span className='text-xs sm:text-sm text-gray-600'>50</span>

                        </div>
                        <motion.div
                      variants={fadeIn('up', 1.1)}
                        className="text-center mt-12">
                            <motion.p variants={fadeIn('up', 1.2)} className='text-center text-gray-600 mb-4 text-xl'>Ready to get started?</motion.p>
                            <motion.button variants={fadeIn('up', 1.3)}
                               whileHover={{ scale: 1.05 }}
                               whileTap={{ scale: 0.90 }}    className='bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-all  hover:scale-[1.1]'>Get started</motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    )
}

export default PricingSection