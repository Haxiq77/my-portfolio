import React from 'react'
import AboutImage from '../assets/AboutImage.png'
import { motion } from "motion/react"


const About = () => {
  return (
    <div className =" border-t border-t-black bg-gray-950 text-white py-20" id='about'>
        <div className='container mx-auto px-8 md:px-16 lg:px-24'> 
        <h2  className='text-4xl font-extrabold text-center mb-12'> About Me </h2>
               
                <div className='flex flex-col md:flex-row items-center md:space-x-12'>
                <motion.img 
                src={AboutImage} 
                alt="About Me"
                 className='-72 h-80 rounded-lg object-cover shadow-lg ring-4 ring-gray-400/40 hover:scale-105 '
                  initial={{ x: -150, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  viewport={{ once: true }}
                 />
                    <motion.p
                      className="max-w-2xl text-lg leading-relaxed tracking-wide text-gray-300"
                      initial={{ x: 150, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      viewport={{ once: true }}
                      > 
                    I am Muhammad Haziq Bin Mohd Latib, a motivated Full-Stack Developer with expertise in building modern, scalable, and responsive web applications. Skilled in both front-end and back-end technologies,
                     I focus on delivering clean, efficient, and maintainable code. I am eager to contribute to innovative projects, grow professionally, and add value to dynamic development teams.
                     </motion.p>
                </div>

                <div className ="mt-12 flex justify-between text-center">  
                     <div>  
                        <h2 className ='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-600'>  
                            React,Laravel,Sql,python  </h2>
                        <p> Coding Experience</p>
                     </div>
              

                     <div>  
                        <h3 className ='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-600'>
                              6 months  </h3>
                        <p> Intership Experience Completed</p>
                     </div>

                     <div>  
                        <h3 className ='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-600'>  
                            University Malaya  </h3>
                        <p> Background Study </p>
                     </div>
                </div>



         </div>
    </div>
  )
}

export default About
