import React from 'react'
import Heading from "../Home/Heading"
const Features = () => {
  return (
    <div className="text-center flex flex-col items-center gap-4 px-4">
  <Heading head="FEATURES THAT YOU WILL LOVE" />

  <h1 className="font-archivo font-bold text-[32px] sm:text-[36px] md:text-[42px] lg:text-[50px] leading-tight tracking-tight">
    Empowering Your Financial Journey
  </h1>

  <p className="text-[#454545] font-archivo font-normal text-[16px] sm:text-[18px] md:text-[20px] leading-relaxed max-w-[700px]">
    At Sri Stutzen, we combine decades of experience with modern
    <br className="hidden sm:block" />
    processes to give you the best chit fund experience.
  </p>
</div>

  )
}

export default Features