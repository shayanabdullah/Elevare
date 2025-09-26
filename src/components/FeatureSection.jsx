import React from 'react'
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'
const features = [
    {
      icon: "🔍", 
      title: "Find out what you need",
      description: "We present you a proposal and discuss nitty-gritty like"
    },
    {
      icon: "⚙️",
      title: "Work out the details", 
      description: "Communication protocols apart from engagement models"
    },
    {
      icon: "🚀",
      title: "We get to work fast",
      description: "Protocols apart from engage models, pricing billing"
    }
  ]
const FeatureSection = () => {
    return (
        <motion.section
         variants={fadeIn('up', 0.2)}
         initial= "hidden"
         whileInView='show'
        className='px-4 py-16 '>
            <div className="container max-w-7xl">
                {/* heading text */}
                <motion.div 
                variants={fadeIn('up', 0.3)}
                className="heading text-center pb-16">
                <motion.h2 
                variants={textVariant(0.2)}
                className='font-bold text-3xl pb-2'>How can we help your business?</motion.h2>
                <motion.p 
                variants={fadeIn('up', 0.4)}
                className='text-gray-600'>When you resell besnik, you build trust and increase</motion.p>
                </motion.div>


                {/* feature box */}
                    <motion.div
                    variants={fadeIn('up', 0.5)}
                    className='grid grid-cols-1 md:grid-cols-3 gap-8 '>
                        {
                            features.map((feature, index)=>(
                                <motion.div
                                variants={fadeIn('up', 0.3 * (index + 1))}
                                key={index} className='flex flex-col items-center text-center p-6'>
                                    <motion.div
                                       variants={fadeIn('down', 0.4 * (index + 1))}
                                    
                                    className="w-24 h-24 rounded-full mb-6 flex items-center justify-center" style={{
                                        backgroundColor : index === 0 ? "#F1EFFD" : index === 1 ? "#FEE7E7" : "#FFF3E4"
                                    }}>
                                        <motion.div 
                                        variants={fadeIn('up', 0.5 * (index + 1))} 
                                        className="text-3xl">{feature.icon}</motion.div >

                                    </motion.div>

                                    <motion.h3
                                    variants={textVariant(0.3)}
                                    className='text-2xl font-medium pb-3'>{feature.title}</motion.h3>
                                    <motion.p 
                                    variants={fadeIn('up', 0.6 * (index + 1) )}
                                    className='text-gray-500 text-center'>
                                        {feature.description}
                                        </motion.p>
                                </motion.div>
                            ))
                        }
                    </motion.div>

                {/* button */}

                < motion.div 
                variants={fadeIn('up', 0.7)}
                className="w-full text-center mt-12">
                    <motion.button 
                    variants={fadeIn('up', 0.8)}
                    whileHover={{ scale : 1.05}}
                    whileTap={{scale : 0.95}}
                    className='bg-blue-600 text-white cursor-pointer px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors  relative z-50'>Become a Partner
                    <div className="absolute w-full h-full -z-20 bg-blue-600/50 rounded-full blur-xl top-0 left-0"></div>
                    </motion.button>
                 
                </ motion.div>
            </div>
        </motion.section>
    )
}

export default FeatureSection