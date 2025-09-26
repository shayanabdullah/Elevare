import React, { useState } from "react"
import { HiMenu, HiX } from "react-icons/hi"
import { motion } from "motion/react"
import { fadeIn } from "../utils/motion";

const Navber = () => {

    const [isMenuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('#home')
    const navLinks = [
        { href: '#home', label: "Home" },
        { href: '#about', label: "About Us" },
        { href: '#service', label: "Our Services" },
        { href: '#testimonials', label: "Testimonials" },
    ]


    return (
        <>
            <motion.nav
                variants={fadeIn('down', 0.2)}
                initial='hidden'
                whileInView='show'
                viewport={{ once: true }}
                className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-[999] border-b border-gray-100 shadow-sm ">

                <div className="w-full container mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 md:h-20 h-16">
                    {/* logo */}
                    <div className="flex items-center gap-1 cursor-pointer">
                        <div className="w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity"></div>
                        <div className="w-4 h-4 bg-red-500 -ml-2 rounded-full opacity-100 hover:opacity-75 transition-opacity"></div>

                    </div>


                    {/* mobile menu-bar */}
                    <button onClick={() => setMenuOpen(!isMenuOpen)} className="md:hidden p-2">
                        {
                            isMenuOpen ? '' : <HiMenu className="size-6" />
                        }
                    </button>

                    {/* desktop nav-items */}

                    <div className="hidden md:flex items-center gap-10">
                        {
                            navLinks.map((link, index) => (
                                <a key={index} href={link.href}
                                    onClick={() => setActiveLink(link.href)}
                                    className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-blue-600 after:transition-all ${activeLink === link.href ? "text-blue-600 after:w-full" : "text-gray-600 hover:text-gray-900"}`}>

                                    {link.label}
                                </a>
                            ))
                        }
                    </div>

                    {/* buttons */}

                    <button className="hidden md:block bg-blue-600 text-white px-6 py-2.5 rounded-lg  hover:bg-blue-700 transition-all text-sm font-medium hover:shadow-lg hover:shadow-blue-100">
                        <a href="#newsletter">Get in touch</a>
                    </button>





                </div>


                {/* mobile menu items */}
                {
                    <div className="md:hidden bg-white relative">
                        <div className={`flex flex-col px-5 gap-y-5   py-10 w-full max-w-[350px] h-[100vh] bg-gray-100 fixed top-0   ${isMenuOpen ? "translate-x-0 " : "translate-x-[-100%]"} duration-300 ease-in-out z-50`}>
                            {
                                navLinks.map((link, index) => (
                                    <a href={link.href} key={index} onClick={() => {
                                        setActiveLink(link.href);
                                        setMenuOpen(false);
                                    }
                                    }

                                        className={`
                                            block text-sm font-medium py-2 ${activeLink === link.href ? "text-blue-500" : "text-gray-900"}`}>
                                        {link.label}
                                    </a>
                                ))
                            }

                            <div className="absolute top-[5%] right-[8%]" onClick={() => setMenuOpen(!isMenuOpen)} >
                                <HiX className="size-6" />
                            </div>


                            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg  hover:bg-blue-700 transition-all text-sm font-medium hover:shadow-lg hover:shadow-blue-100 max-w-[200px]">
                                <a href="#newsletter">Get in touch</a>
                            </button>
                        </div>

                        {
                            isMenuOpen && (
                                <div className="w-full h-screen bg-gray-400 opacity-55 fixed top-0 left-0 bottom-0 right-0 z-20 cursor-pointer " onClick={() => setMenuOpen(false)}></div>
                            )
                        }
                    </div>

                }
            </motion.nav>
        </>
    )
}

export default Navber