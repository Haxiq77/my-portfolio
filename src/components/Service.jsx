import React from 'react'

const services =[
    {id:1,
         title:"Web Design", 
         description:"Creating visually appealing and user-friendly website designs that enhance user experience and engagement."
    },
    {   id:2,
        title:"Web Development", 
        description:"Building responsive and functional websites using modern technologies to ensure optimal performance across all devices."       
    },
    {   id:3,
        title:"Backend Development",            
        description:"Developing robust server-side applications and APIs to support seamless data management and integration."
    },

    {id:4,
     title:"Database Management",            
     description:"Designing and maintaining efficient database systems to ensure data integrity, security, and accessibility."
    },

    {id:5,
       title:"Content Management",            
       description:"Implementing and customizing content management systems (CMS) to facilitate easy content creation and updates." 
    },

    {id:6,
       title:"Digital Marketing",            
       description:"Developing and executing digital marketing strategies to enhance online presence and drive traffic to websites."
    },
];


const Service = () => {
  return (
     <div className =" border-t border-t-black bg-gray-950 text-white py-20" id='service'>
        <div className='container mx-auto px-8 md:px-16 lg:px-24'> 
        <h2  className='text-4xl font-extrabold text-center mb-12'> My Service </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'> 
           {services.map((service) => (
             <div 
                 key={service.id} 
                 className='bg-gray-800 px-6 pb-6 rounded-lg shadow-lg  transform transition-transform duration-300 hover:scale-105'
                 >
                  <div 
                  className='text-right text-2xl font-bold  text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400'
                  >
                    {service.id}
                  </div>

                    <h3 className='mt-2 text-2xl font-bold  text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400'>
                        {service.title}
                    </h3>

                    <p className= "mt-2 text-gray-300">{service.description}</p>
                <a href="#" 
                className='mt-4 inline-block text-blue-400 hover:underline'> Learn More </a>
             </div>
            ))}
            </div>
        </div>
     </div>

  )
}

export default Service
