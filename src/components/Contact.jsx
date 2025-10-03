import React from 'react'
import { FaEnvelope, FaMapMarkedAlt,FaPhone,FaInstagram, FaGithub, FaTiktok } from 'react-icons/fa'
const Contact = () => {
  return (
    <div>
      <div className =" border-t border-t-black bg-gray-950 text-white py-20" id='contact'>
        <div className='container mx-auto px-8 md:px-16 lg:px-24'> 
        <h2  className='text-4xl font-extrabold text-center mb-12'> My contact </h2>
        <div className='flex flex-col md:flex-row items-center md:space-x-12'>
           
           
            <div className='flex-1'>   
                <h3>  Let's Talk  </h3>
                <p> I'm open to discussing web development projects or partnership opportunities  </p>


                <div className='mb-4 mt-8'> 
                     <FaEnvelope className='inline-block text-green-400 mr-2' className='hover:underline'>   </FaEnvelope> 
                     <a href='mailto:muhdhaziq120704@gmail.com'>muhdhaziq120704@gmail.com    </a>

                 </div>
                

                <div className='mb-4 '> 
                     <FaPhone className='inline-block text-green-400 mr-2' className='hover:underline'>   </FaPhone> 
                        <span >+60 19-284 8264   </span>
                 </div>


                   <div className='mb-4 '> 
                     <FaMapMarkedAlt className='inline-block text-green-400 mr-2' className='hover:underline'>   </FaMapMarkedAlt> 
                        <span >Petaling Jaya,Kuala Lumpur,Malaysia </span>
                   </div>

            </div>

               {/* split between 2 */}
              <div className = 'flex-1 w-full'>  
                <form className='space-y-4' >
                   <div>

                       {/* Instagram */}
                       <div className=" mb-4 mt-8 flex items-center space-x-3">
                       <FaInstagram className="text-pink-500 text-2xl" />
                       <span>hazzxiq</span>
                       </div>

          {/* GitHub */}
            <div className=" mb-4 flex items-center space-x-3">
            <FaGithub className="text-gray-200 text-2xl" />
            <span>Haxiq77</span>
            </div>

          {/* TikTok */}
            <div className="mb-4 flex items-center space-x-3">
            <FaTiktok className="text-black bg-white rounded-full text-2xl p-1" />
            <span>cravelemontea</span>
            </div>

                    </div>                    
                    </form>   


             </div>
         </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
