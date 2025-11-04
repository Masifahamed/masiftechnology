import React from 'react'
import teamimg from '../../assets/teamimg.png'
import righticon from '../../assets/righticon.png'
import arrow from '../../assets/arrow.png'
import dotted from '../../assets/dotted.png'

const WhychooseUs = () => {
  return (
    <section className='mb-7'>
  <div className='lg:h-[600px] bg-[#EAF3F280]  relative flex flex-col lg:flex-row font-archivo py-8 lg:py-0 px-4 sm:px-6 lg:px-8'>
    {/* Image Section */}
    <div className='flex justify-center lg:justify-start lg:ms-[102px] lg:pt-15 order-2 lg:order-1 mt-8 lg:mt-0'>
      <img 
        src={teamimg} 
        alt="group image" 
        className='z-3 w-full max-w-[300px] sm:max-w-[400px] lg:w-[500px]  lg:h-[450px]'
      />
    </div>

    {/* Content Section */}
    <div className='lg:ms-[50px] lg:mt-[60px] order-1 lg:order-2 w-full max-w-4xl mx-auto lg:mx-0'>
      <h1 className='font-archivo font-bold text-[32px] sm:text-[40px] lg:text-[50px] leading-[110%] lg:leading-[100%] tracking-[0%] text-center lg:text-left'>
        Why Choose Us
      </h1>
      
      {/* Tabs Navigation */}
      <div className='flex sm:flex-row mt-6 lg:mt-[30px] lg:gap-20 sm:gap-20 bg-white rounded-full max-w-[660px] mx-auto lg:mx-0'>
        <div className='rounded-full bg-[#FEA528] font-bold w-full sm:w-[200px] font-[700] p-3 sm:p-[10px] text-white text-[18px] sm:text-[20px] lg:text-[25px] items-center flex justify-center'>
          Experienced
        </div>
        <div className='text-[#19904C] font-[700] items-center flex text-[18px] sm:text-[20px] lg:text-[25px] justify-center p-3 sm:p-0'>
          Vibrant
        </div>
        <div className='text-[#19904C] font-[700] items-center flex text-[18px] sm:text-[20px] lg:text-[25px] justify-center p-3 sm:p-0'>
          Professional
        </div>
      </div>

      {/* Description */}
      <p className='mt-6 lg:mt-4 text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-center lg:text-left'>
        With over years of reliable service, Sri Mangalam Chit Funds has earned the trust of thousands 
        through consistent financial expertise, 
        transparent operations, and a commitment to customer success.
      </p>

      {/* Features List */}
      <div className='flex flex-col mt-6 lg:mt-2 gap-4 lg:gap-2'>
        <div className='flex items-start lg:items-center gap-3 lg:gap-4'>
          <img src={righticon} alt="right symbol" className='w-5 h-5 lg:w-6 lg:h-6 mt-1 lg:mt-0 flex-shrink-0' />
          <p className='font-archivo font-medium text-[16px] sm:text-[18px] lg:text-[20px] leading-[24px] sm:leading-[28px] lg:leading-[34px] tracking-[2%]'>
            30+ years of trusted financial service in the chit fund industry
          </p>
        </div>
        <div className='flex items-start lg:items-center gap-3 lg:gap-4'>
          <img src={righticon} alt="right symbol" className='w-5 h-5 lg:w-6 lg:h-6 mt-1 lg:mt-0 flex-shrink-0' />
          <p className='font-archivo font-medium text-[16px] sm:text-[18px] lg:text-[20px] leading-[24px] sm:leading-[28px] lg:leading-[34px] tracking-[2%]'>
            Proven expertise in managing savings and returns efficiently
          </p>
        </div>
        <div className='flex items-start gap-3 lg:gap-4'>
          <img src={righticon} alt="right symbol" className='w-5 h-5 lg:w-6 lg:h-6 mt-1 flex-shrink-0' />
          <p className='font-archivo font-medium text-[16px] sm:text-[18px] lg:text-[20px] leading-[24px] sm:leading-[28px] lg:leading-[34px] tracking-[2%]'>
            A long-standing reputation built on transparency and customer satisfaction
          </p>
        </div>
      </div>

      {/* CTA Button */}
      <div className='flex justify-center lg:justify-start mt-6 lg:mt-3'>
        <div className='bg-[#19904C] px-6 py-3 flex justify-center items-center cursor-pointer rounded-[10px] font-archivo text-white text-[16px] sm:text-lg font-medium hover:bg-[#147a3d] transition-colors whitespace-nowrap gap-3 w-full max-w-[280px] sm:w-[200px]'>
          Enquire now
          <img src={arrow} alt="arrow" className='w-4 h-4 sm:w-5 sm:h-5' />
        </div>
      </div>
      <img src={dotted} alt="design of dotted" className='absolute right-0 bottom-0'/>
    </div>
  </div>
  
</section>
  )
}

export default WhychooseUs