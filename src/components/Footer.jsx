import React from 'react'
import { FaFacebookF,  FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { fadeIn, textVariant } from '../utils/motion'
const footerLinks = {
    company: [
      { name: 'About', href: '#about' },
      { name: 'Terms of Use', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'How it Works', href: '#' },
      { name: 'Contact Us', href: '#' },
    ],
    getHelp: [
      { name: 'Support Carrer', href: '#' },
      { name: '24h Service', href: '#' },
      { name: 'Quick Chat', href: '#' },
    ],
    support: [
      { name: 'FAQ', href: '#' },
      { name: 'Policy', href: '#' },
      { name: 'Business', href: '#' },
    ],
    contact: [
      { name: 'WhatsApp', href: '#' },
      { name: 'Support 24', href: '#' },
    ],
  }
const Footer = () => {
    return (
        <motion.footer
        variants={fadeIn('up', 0.2)}
        initial="hidden"
        whileInView="show"
        className='bg-gray-100'>
            <div className='container mx-auto px-4 sm:px-4 lg:px-8 py-16'>
                <motion.div variants={fadeIn('up', 0.3)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* logo/ brand column */}
                    <motion.div variants={fadeIn('right', 0.4)} className="lg:col-span-4 pb-2">
                        <motion.div variants={fadeIn('down', 0.5)} className="flex items-center gap-1 mb-6">
                            <div className="w-4 h-4 rounded-full bg-blue-500 opacity-75"></div>
                            <div className="w-4 h-4 rounded-full bg-red-500 -ml-2"></div>
                            <h2 className='text-xl font-medium ml-2'>Elevare</h2>
                        </motion.div>
                    
                        <motion.p variants={fadeIn('up', 0.6)} className='text-gray-600 mb-6 font-medium '>Elevare empowers businesses with smart tools and insights to accelerate growth and achieve success. Innovate, optimize, and scale with confidence</motion.p>
                        <motion.div variants={fadeIn('up', 0.7)} className="flex items-center gap-4 mt-2">
                            <motion.a whileHover={{ scale: 1.1 }} href="https://www.facebook.com/profile.php?id=61580061792886" className='w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center hover:bg-blue-600 transition-colors hover:text-white text-xl text-gray-600'>
                                <FaFacebookF />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.1 }} href="#" className='w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center hover:bg-blue-400 transition-colors hover:text-white text-xl text-gray-600'>
                                <FaTwitter />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.1 }} href="www.linkedin.com/in/shayan-abdullah" className='w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center hover:bg-blue-600 transition-colors hover:text-white text-2xl text-gray-600'>
                                <FaLinkedinIn />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.1 }} href="https://github.com/shayanabdullah" className='w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center hover:bg-blue-600 transition-colors hover:text-white text-2xl text-gray-600'>
                                <FaGithub />
                            </motion.a>
                        </motion.div>
                    </motion.div>
                  

                    {/* Links Columns*/}
                    <motion.div variants={fadeIn('left', 0.4)}   className="lg:col-span-8">
                        <div className="sm:ml-6">
                        <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 sm:gap-8 gap-5 px-5">
                            {Object.entries(footerLinks).map(([catagory, links], catagoryIndex)=>(
                           <motion.div variants={fadeIn('up', 0.3 * (catagoryIndex + 1))} className="" key={catagory}>
                                 <motion.h3 variants={textVariant(0.2)}  className='text-lg mb-4 font-medium capitalize'>{catagory}</motion.h3>
                           <motion.ul variants={fadeIn('up', 0.4)} className='space-y-3'>
                            {
                                links.map((link,index)=>(
                                    <motion.li key={index}>
                                        <motion.a whileHover={{ x: 5 }} href={link.href } className='text-gray-600 font-normal hover:text-gray-900 transition-all hover:underline'>{link.name}</motion.a>
                                    </motion.li>
                                ))
                                   
                            
                            }
                           </motion.ul>
                             
                           </motion.div>
                     
                        ))}</div>
                 
                        </div>
                    </motion.div>

                </motion.div>


                {/* copyright */}
                <motion.div  variants={fadeIn('up', 0.8)}    className="mt-12 pt-8 border-t-2 border-gray-200 ">
                <motion.div variants={fadeIn('up', 0.9)} className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <motion.p variants={fadeIn('right', 1.0)} className='text-gray-600 text-sm font-normal'>Copyright © 2025</motion.p>
                    <motion.p variants={fadeIn('left', 1.0)} className='text-gray-600 text-sm font-normal'>Created by Shayan Abdullah</motion.p>
                </motion.div>
            </motion.div>
            </div>

           
        </motion.footer>
    )
}

export default Footer