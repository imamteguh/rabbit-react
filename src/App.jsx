import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrowseListing from './components/BrowseListing'
import Sell from './components/Sell'
import Categories from './components/Categories'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false
    });
  }, []);

  return (
    <div className='min-h-screen bg-gradient-to-b from-[#10023f] to-[#300c92] text-white'>
      <Navbar />
      <Hero />
      <BrowseListing />
      <Sell />
      <Categories />
      <Pricing />
      <Footer />
    </div>
  )
}

export default App