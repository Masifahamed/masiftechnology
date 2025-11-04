import React from 'react'
import { icons } from '../../utils/constant'
import Button from './Button'
// 1. 0% 0%    → Top-Left corner
// 2. 85% 0%   → Top-Right edge (before triangle)
// 3. 100% 50% → Triangle Tip (right side center)
// 4. 85% 100% → Bottom-Right edge (after triangle)  
// 5. 0% 100%  → Bottom-Left corner
{/* <div 
  className='bg-[#123737CC] w-[410px] h-[330px] opacity-0.3 z-1 absolute left-[148px] top-[80px]'
  style={{
    clipPath: 'polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)'
  }}
></div> */}
const Herosection = () => {
  const containerdesign = {
  text1style:
    "text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-[#00A550] font-archivo tracking-wide font-medium",
  text2style:
    "text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl text-white font-archivo font-bold leading-tight max-w-[90%] sm:max-w-[320px] md:max-w-[450px] lg:max-w-[600px]",
  para:
    "text-xs sm:text-sm md:text-base lg:text-lg text-white font-archivo leading-relaxed tracking-wide max-w-[90%] sm:max-w-[320px] md:max-w-[450px] lg:max-w-[600px]",
};

const trianglecontainer = {
  text1: "Flexible savings",
  text2: "Secure Your Future with Our Trusted Chit Plans",
  para: "Join over 5000+ satisfied customers who trust Sri Mangalam Chit Funds for their financial growth and security.",
  button: <Button text="Get Started Now" />,
};

return (
  <section className="flex justify-center items-center mt-10 sm:mt-16 md:mt-20 lg:mt-0 relative w-full">
    <div className="relative w-full">
      {/* Background Image */}
      <img
        src={icons.heroimg}
        alt="heroimg"
        className="object-cover w-full h-[300px] sm:h-[600px] md:h-[450px] lg:h-[500px]"
      />

      {/* Polygon Container */}
      <div
        className="absolute bg-[#123737CC] text-left px-6 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10 lg:px-12 lg:py-12"
        style={{
          clipPath:
            "polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)",
          top: "10%",
          left: "5%",
          right: "auto",
          width: "80%",
          maxWidth: "600px",
        }}
      >
        <ul className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          <li className={containerdesign.text1style}>
            {trianglecontainer.text1}
          </li>
          <li className={containerdesign.text2style}>
            {trianglecontainer.text2}
          </li>
          <li className={containerdesign.para}>
            {trianglecontainer.para}
          </li>
          <li>{trianglecontainer.button}</li>
        </ul>
      </div>
    </div>
  </section>

  )
}

export default Herosection