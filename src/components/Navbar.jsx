import React from 'react'

const Navbar = () => {
  return (
    <nav className ='bg-black text-white  w-full px-8 md:px-16 lg:px:24'>
       <div className="max-w-7xl mx-auto py-4 flex items-center justify-between">
         <div className='text-2xl font-bold mr-10' > Haziq </div>
         <div className='hidden md:flex space-x-10'>
                <a href = "#home" className='hover:text-gray-400'> Home</a>
                <a href = "#about" className='hover:text-gray-400'> About Me</a>
                <a href = "#service" className='hover:text-gray-400'> Service </a>
                <a href = "#contact" className='hover:text-gray-400'> Contact</a>
                 </div>

                 <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full hidden md:inline transform transition-transform duration-300 hover:scale-105'> Connect Me  </button>
         </div>
    </nav>
  )
}

export default Navbar
