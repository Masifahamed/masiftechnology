import React from 'react'
import Herosection from '../components/Home/Herosection'
import Features from '../components/Home/Features'
import Cardsdata from '../components/Home/Cardsdata'
import WhychooseUs from '../components/Home/WhychooseUs'
import TwoCards from '../components/Home/TwoCards'
import OurLegacy from '../components/Home/OurLegacy'
import Customers from '../components/Home/Customers'
import LatestNews from '../components/Home/LatestNews'
import Testimonal from '../components/Home/Testimonal'
import SoftwareApp from '../components/Home/SoftwareApp'
import Companies from '../components/Home/Companies'
import Footer from '../components/Footer'
import FinalSection from '../components/Home/FinalSection'

const HomePage = () => {
  return (
    <>
    {/* Hero section */}
      <Herosection />
      {/* Features section   */}
      <Features />
      {/* Cards Section */}
      <Cardsdata />
        {/* Two Cards section */}
      <TwoCards/>
      {/* Our Legacy */}
      <OurLegacy/>
  {/* Why choose Us section */}
<WhychooseUs/>
     {/* Cutsomers section */}
  <Customers />
     {/* Latest News */}
     <LatestNews/>
     {/* Our Testtimonials */}
     <Testimonal/>
      {/* software application */}
      <SoftwareApp/>
      {/* Companies section */}
      <Companies/>
        {/* Footer section */}
      <Footer/>
      {/* Final Section */}
      <FinalSection/>
      {/* Box Div design */}
   
     
    </>
  )
}

export default HomePage