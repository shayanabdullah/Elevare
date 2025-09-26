import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';
import './client.css'
import { motion } from 'motion/react';
import { fadeIn, textVariant } from '../utils/motion';
const Clients = () => {

  const testimonials = [
    {
      id: 1,
      name: "Robin Ayala Doe",
      image: "https://randomuser.me/api/portraits/men/77.jpg",
      text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast.",
    },
    {
      id: 2,
      name: "John De marli",
      image: "https://randomuser.me/api/portraits/women/90.jpg",
      text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove.",
    },
    {
      id: 3,
      name: "Rowhan Smith",
      image: "https://randomuser.me/api/portraits/men/90.jpg",
      text: "When she reached the first hills of the Mountains, she had a last view back on the of her hometown Bookmarksgrove, the headline.",
    },
    {
      id: 4,
      name: "Sarah Johnson",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      text: "The customer service has been exceptional. They went above and beyond to help me solve my problems and were always available when I needed them.",
    },
    {
      id: 5,
      name: "Michael Chen",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      text: "I've been using their services for over a year now and couldn't be happier. The platform is intuitive and the features are exactly what I needed for my business.",
    },
    {
      id: 6,
      name: "Emma Wilson",
      image: "https://randomuser.me/api/portraits/women/28.jpg",
      text: "What impressed me most was how quickly they responded to my requests. The team is professional, knowledgeable, and truly cares about their customers' success.",
    },

  ];


  return (
    <motion.section
      variants={fadeIn('up', 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      id='testimonials' className='py-16 px-4 relative '>
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={fadeIn('up', 0.3)}
          className="text-center mb-12 px-1">
          <motion.h2 variants={textVariant(0.2)} className='text-3xl md:text-4xl font-bold mb-4 capitalize'>What our happy client say</motion.h2>
          <motion.p variants={fadeIn('up', 0.4)} className='font-normal text-gray-600 text-lg pt-2'>Things that make it the best place to start trading</motion.p>



        </motion.div>
        {/* testimonials */}
        <motion.div variants={fadeIn('up', 0.5)} className="relative">
          <Swiper
            navigation={
              {
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }
            }
            spaceBetween={30}
            loop={true}
            pagination={{
              clickable: false,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              600: {
                slidesPerView: 2,

              },
              1024: {
                slidesPerView: 3,

              },
            }}
            modules={[Navigation]}
            className="testimonials-swiper md:mb-12"
          >  {
              testimonials.map((client, index) => (
                <SwiperSlide key={client.id} className='h-full md:py-12 py-4 '>
                  <motion.div variants={fadeIn('up', 0.3 * (index + 1))} className="h-full text-center bg-white p-4 border border-gray-200 rounded-lg shadow flex flex-col items-center justify-center ">
                    <motion.div variants={fadeIn('down', 0.4 * (index + 1))} className="w-24 h-24 mb-5">
                      <motion.img variants={fadeIn('up', 0.5 * (index + 1))}
                        src={client.image} alt="client image" className=' rounded-full object-cover' />
                    </motion.div>
                    <motion.div variants={fadeIn('up', 0.4 * (index + 1))} className="flex items-center justify-center gap-1">
                      {[...Array(5)].map((_, starIndex) => (
                        <motion.span variants={fadeIn('up', 0.1 * starIndex)} className='text-blue-600 text-[20px]'>★</motion.span>

                      ))}
                    </motion.div>
                    <motion.h3 variants={textVariant(0.3)} className='text-xl font-semibold mb-3'>{client.name}</motion.h3>
                    <motion.p variants={fadeIn('up', 0.6 * (index + 1))} className='text-gray-600 font-normal text-base'>{client.text}</motion.p>
                  </motion.div>
                </SwiperSlide>
              ))
            }


          </Swiper>
        </motion.div >


        {/* navigation-btn */}
        <motion.div variants={fadeIn('up', 0.7)} className=" flex justify-center gap-4 mt-8">
          <motion.button variants={fadeIn('right', 0.8)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className='swiper-button-prev-custom w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-pointer'>
            <BsChevronLeft className='size-6' />
          </motion.button>


          <motion.button
            variants={fadeIn('left', 0.8)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className='swiper-button-next-custom w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-pointer'>
            <BsChevronRight className='size-6' />
          </motion.button>


        </motion.div>


      </div>
    </motion.section>


  )
}

export default Clients