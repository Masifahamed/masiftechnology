import React from 'react'
import circle from '../../assets/circle.png'
import background from '../../assets/background.png'

const TwoCards = () => {
  return (
  <div className='mb-5 mt-10  sm:mt-10 lg:flex lg:gap-5 grid grid-cols-1 lg:grid-cols-2 justify-center lg:justify-center'>
  {/* First Card */}
  <div className='rounded-[29px] bg-[#282E7E] w-full max-w-[600px] h-[250px] sm:h-[280px] lg:h-[300px] lg:w-[600px] relative flex overflow-hidden mx-auto lg:mx-0 mb-4 lg:mb-0'>
    <img src={circle} alt="circle" className='w-auto h-full' />
    <div className='flex flex-col gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-10 lg:mt-15 w-full max-w-[400px] z-3 px-4 sm:px-6'>
      <span className='font-plusJakartaSans text-[#FFFFFF] font-bold text-[16px] sm:text-[18px] lg:text-[20px] tracking-[2%] wrap-anywhere leading-tight'>
        Discipline in savings today <br /> is the foundation of your
        dreams tomorrow.
      </span>
      <span className='bg-[#000545] flex-start text-[#FFFFFF] text-[14px] sm:text-[15px] lg:text-[17px] leading-[20px] sm:leading-[22px] lg:leading-[25px] tracking-[2%] wrap-anywhere rounded-[14px] p-3 w-full max-w-[280px] h-auto min-h-[100px] sm:min-h-[90px] lg:h-[120px] font-bold'>
        <p>
        MR. A.Gobalakrishnan <br />
        DIRECTOR <br />
        SRI MANGALAM CHIT FUND
        </p>
      </span>
    </div>
    <img 
      src={background} 
      alt="background image" 
      className='z-1 absolute object-cover left-0 top-1/2 transform -translate-y-1/2 w-full h-full' 
    />
  </div>

  {/* Second Card */}
  <div className='rounded-[29px] bg-[#E88700] text-[#FFFFFF] w-full max-w-[600px] h-[250px] sm:h-[280px] lg:h-[300px] lg:w-[600px] relative flex overflow-hidden mx-auto lg:mx-0'>
    <img src={circle} alt="circle" className='w-auto h-full' />
    <div className='flex flex-col gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-10 lg:mt-15 w-full max-w-[400px] z-3 px-4 sm:px-6'>
      <span className='font-plusJakartaSans text-[#FFFFFF] font-bold text-[16px] sm:text-[18px] lg:text-[20px] tracking-[2%] leading-tight'>
        We don't just manage <br /> money - we build <br /> lifelong trust
      </span>
      <span className='bg-[#A15E00] text-[#FFFFFF] rounded-[14px] p-3 w-full max-w-[280px] h-auto min-h-[80px] sm:min-h-[90px] lg:h-[120px] font-bold leading-[20px] sm:leading-[22px] lg:leading-[25px] uppercase text-[14px] sm:text-[15px] lg:text-[17px]'>
        PMJF Lion S.Bethuraj <br />
        MANAGING DIRECTOR <br />
        Sri mangalam chit fund
      </span>
    </div>
    <img 
      src={background} 
      alt="background image" 
      className='z-1 absolute object-cover left-0 top-1/2 transform -translate-y-1/2 w-full h-full' 
    />
  </div>
</div>
  )
}

export default TwoCards