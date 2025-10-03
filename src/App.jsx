import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Service from './components/Service'
import Technologies from './components/Technologies'
import Contact from './components/Contact'
import Footer from './components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div >
        <Navbar/>  {/*how to route the other coponent to display at website */}
        <Hero/>
        <About/>
        <Service/>
        <Technologies/>
         <Contact/>
         <Footer/>
      </div>
    </>
  )
}

export default App
