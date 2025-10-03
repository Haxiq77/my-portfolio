import React from 'react'
import heroImage from '../assets/heroImage.png'

const Hero = () => {
  return (
    <div className="bg-gray-950  text-white text-center py-16">
      {/* ✅ Image */}
      <img 
        src={heroImage} 
        alt="Profile" 
        className="mx-auto w-48 h-55 object-cover rounded-full  shadow-lg object-over transform
        transition-transform duration-300 hover:scale-105  "
      />

      {/* ✅ Heading */}
      <h1 className="text-3xl font-bold mt-4">
        I'm{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Muhammad Haziq Bin Mohd Latib</span>, Full-Stack Developer
      </h1>

      {/* ✅ Description */}
      <p className="mt-2 text-gray-400">
        I specialize in building modern and responsive web applications using the latest technologies.
      </p>

      {/* ✅ Buttons */}
      <div className="mt-6 space-x-4">
        <button className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full hidden md:inline transform transition-transform duration-300 hover:scale-105">
          Contact With Me
        </button>
        <button className="bg-gradient-to-r from-yellow-400 to-red-600 text-white px-4 py-2 rounded-full hidden md:inline transform transition-transform duration-300 hover:scale-105">
          My Resume
        </button>
      </div>
    </div>
  )
}

export default Hero
