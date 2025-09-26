import React from 'react'
import { BiTime } from 'react-icons/bi'
import { BsStack } from 'react-icons/bs'
import { FiSettings } from 'react-icons/fi'
import { HiLightBulb } from 'react-icons/hi'
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'

const Services = () => {

    const services = [
        {
          icon: <BsStack className="w-8 h-8 text-indigo-600" />,
          title: "Web Design",
          description: "One for all and all for one, Muskehounds are always ready.",
          link: "#learn-more"
        },
        {
          icon: <HiLightBulb className="w-8 h-8 text-amber-400" />,
          title: "Ad-Creatives", 
          description: "Alphabet Village and the subline of her own road.",
          link: "#learn-more"
        },
        {
          icon: <FiSettings className="w-8 h-8 text-red-400" />,
          title: "Automation",
          description: "Little Blind Text should turn around and return.",
          link: "#learn-more"
        },
        {
          icon: <BiTime className="w-8 h-8 text-cyan-400" />,
          title: "Infographics",
          description: "Nothing the copy said could convince her.",
          link: "#learn-more"
        }
      ]
    
    return (
        <motion.section
        variants={fadeIn('up', 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        id='service' 
        className='py-20 px-4 sm:px-6 lg:px-8'>
            <motion.div variants={fadeIn('up', 0.3)}
             className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between flex-col md:flex-row gap-12 lg:gap-24 ">
                    {/* header */}
                <motion.div
                variants={fadeIn('right', 0.4)}
                className="md:w-2/5  text-center md:text-left">
                    <motion.h2 variants={textVariant(0.2)} className='font-bold text-3xl md:text-3xl lg:text-4xl mb-6 text-center md:text-left md:w-4/5 md:leading-[120%]'>Future of support <span className='block'>with new shape</span>
                    </motion.h2>
                    <motion.p variants={fadeIn('up', 0.5)} className='text-gray-600 text-lg mb-4 md:w-3/5 text-center md:text-left '>Discuss your goals, determine success metrics, identify problems</motion.p>
                    <motion.div variants={fadeIn('up', 0.6)} className="space-y-3">
                        <div className="flex items-center gap-2 justify-center md:justify-start">
                            <div className="h-5.5 w-5.5 rounded-full bg-indigo-100 flex items-center justify-center animate-pulse">
                                <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 "></div>
                            </div>
                            <p className='text-gray-600 font-medium text-XL'>UX design content strategy</p>

                        </div>

                        <motion.div variants={fadeIn('right', 0.7)} className="flex items-center gap-2 justify-center md:justify-start pr-8 md:pr-0">
                            <div className="h-5.5 w-5.5 rounded-full bg-indigo-100 flex items-center justify-center animate-pulse">
                                <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 "></div>
                            </div>
                            <p className='text-gray-600 font-medium text-XL'>UX Development bring</p>

                        </motion.div>
                    </motion.div>


                    <motion.button variants={fadeIn('up', 0.9)} 
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.90 }}
                       className='bg-indigo-600 text-white px-8 py-3 rounded-full cursor-pointer hover:bg-indigo-700 transition-all  hover:scale-[1.09] mt-8'>Get started</motion.button>
                </motion.div>

                {/*  service grids  */}
                <motion.div variants={fadeIn('left', 0.4)} className="grid grid-cols-1 sm:grid-cols-2  gap-8">
                    
                        {
                           services.map((service, index)=>(
                            <motion.div 
                            variants={fadeIn('up', 0.3 * (index + 1))}
                            whileHover={{ scale: 1.05 }}
                            
                            className="bg-white max-w-72 p-6 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.05] " key={index}>

                                <motion.div  
                                variants={fadeIn('down', 0.4 * (index + 1))}

                                 className="mb-4">{service.icon}</motion.div>
                                <motion.h3 
                                variants={textVariant(0.3)}
                                className='text-2xl font-semibold mb-2'>{service.title}</motion.h3>
                                <motion.p 
                                variants={fadeIn('up', 0.5 * (index + 1))}
                                className='text-gray-600 font-medium mb-4 '>{service.description}</motion.p>

                                <motion.a
                                variants={fadeIn('up', 0.6 * (index + 1))}
                                href="#learn-more" className='text-indigo-600 font-medium uppercase hover:text-indigo-700 transition-colors'>Learn More</motion.a>
                            </motion.div>
                           ))
                        }
                      
                    </motion.div>



                </div>
               
                
            </motion.div>

        </motion.section>
    )
}

export default Services