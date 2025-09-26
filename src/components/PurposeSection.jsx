import React from 'react'
import { motion } from 'motion/react';
import { fadeIn, textVariant } from '../utils/motion';

const PurposeSection = () => {

    const features = [
        {
            icon: "🟣",
            title: "Built for impact",
            description: "We identify and nurture a truly diverse team of designers, developers and marketers"
        },
        {
            icon: "🔴",
            title: "In sync with you",
            description: "We work the way you do by adapting to your workflows and rhythm we aim to blend in for a seamless."
        }
    ];

    return (
        <section id='about' className='w-full bg-gray-50 py-20 px-4 sm:px-6 lg:px-8'>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={fadeIn('right', 0.2)}
                    initial='hidden'
                    whileInView='show'
                className="grid md:grid-cols-3 grid-cols-1 gap-8 items-center">
                    {/* heading text  */}
                    <motion.div    
                        variants={fadeIn('right', 0.3)}
                    className="header-text pb-5 px-2
                    ">
                        <motion.p
                           variants={fadeIn('up', 0.4)}
                        className='text-sm text-purple-600 mb-2 font-medium'>ACHIEVE MORE</motion.p>
                        <motion.h2 
                        variants={textVariant(0.5)}
                        className='text-3xl font-bold md:text-3xl lg:text-4xl lg:w-[85%] md:leading-[130%] text-gray-900 w-full'>Purpose of a convoy is to keep your team</motion.h2>

                    </motion.div>

                    {/* Bullet points  */}

                        <motion.div
                               variants={fadeIn('left', 0.3)}
                                className="col-span-2 grid grid-cols-1 md:grid-cols-2 justify-between gap-8 px-3">
                            {
                                features.map((feature,index)=>(
                                    <motion.div
                                    variants={fadeIn('up', 0.3 * (index + 1))}
                                    className="flex items-start gap-x-4" key={index}>
                                        <motion.div
                                           variants={fadeIn('right', 0.4 * (index + 1))}
                                        className="w-12 h-12 flex items-center justify-start ">
                                            {feature.icon}
                                        </motion.div>
                                 
                                 <motion.div
                                 variants={fadeIn('up', 0.4)}>
                                 <motion.h3
                                 values={textVariant(0.3)}
                                 
                                 className="font-semibold text-xl mb-2 text-gray-900">{feature.title}

                                 </motion.h3>
                                        <motion.p 
                                            variants={fadeIn('up', 0.4)}
                                        className='text-gray-600 '>{feature.description}</motion.p>
                                 </motion.div>

                                    </motion.div>
                                ))
                            }
                        </motion.div>

                </motion.div>
            </div>
        </section>
    )
}

export default PurposeSection