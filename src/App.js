import React from 'react'
import Navbar from './components/Navbar/Navbar'
import HeroSection from './components/HeroSection/HeroSection'
import CategorySection from './components/CategorySection/CategorySection'
import ProductSection from './components/ProductSection/ProductSection'
import PharmacySection from './components/PharmacySection/PharmacySection'
import VehicleSection from './components/VehicalSection/VehicleSection'
import TravelSection from './components/TravelSection/TravelSection'
import VendorSection from './components/VendorSection/VendorSection'
import Footer from './components/FooterSection/Footer'
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs'

const App = () => {
  return (
    <div className='App'>
      <Navbar/>
      <HeroSection/>
      <CategorySection/>
      <ProductSection/>
      <PharmacySection/>
      <VehicleSection/>
      <TravelSection/>
      <VendorSection/>
      <WhyChooseUs/>
      <Footer/>
    </div>
  )
}

export default App

