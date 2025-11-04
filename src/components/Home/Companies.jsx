import React from 'react'
import Heading from './Heading'
import greenarrow from '../../assets/greenarrow.png'
import curve from '../../assets/curve.png'

const Companies = () => {
  return (
    <section className='px-4 sm:px-6 lg:px-10'>
        <Heading head="Sri mgm"/>
        <h1 className='font-archivo font-bold text-[#212121] text-center leading-[100%] tracking-[0%] text-3xl md:text-4xl lg:text-[50px] mb-10 md:mb-16 lg:mb-20'>Group Of Companies</h1>
        
        <div className='flex justify-center'>
            <div className='w-full max-w-[1504px] bg-[#19904C] relative rounded-[20px] flex flex-col lg:flex-row items-center justify-between overflow-hidden min-h-[300px] lg:h-[279px] p-6 sm:p-8 lg:ps-10 lg:pe-6 lg:py-0'>
                
                {/* Text Content */}
                <div className='z-10 w-full lg:w-auto lg:max-w-[571px] text-white font-archivo font-bold text-center lg:text-left mb-6 lg:mb-0'>
                    <h3 className='text-2xl sm:text-3xl lg:text-[32px] leading-[1.2] sm:leading-[1.3] lg:leading-[50px]'>
                        From savings to lump sum needs, our
                         experts will help you choose the chit
                         plan that perfectly suits your goals.
                    </h3>
                </div>

                {/* Curve Image */}
                <img 
                    src={curve} 
                    alt="curve" 
                    className='absolute right-0 bottom-0 h-full z-1 opacity-70 lg:opacity-100 lg:right-20 max-w-[200px] sm:max-w-[300px] lg:max-w-none'
                />
                
                {/* Button */}
                <div className='z-10 flex justify-center lg:justify-end w-full lg:w-auto'>
                    <div className='bg-[#FFFFFF] text-[#19904C] px-6 py-3 flex justify-center items-center cursor-pointer rounded-[10px] font-archivo text-[16px] font-medium transition-colors whitespace-nowrap gap-3 hover:bg-gray-100 min-w-[200px] sm:min-w-[240px] lg:w-[200px]'>
                        Enquire now
                        <img src={greenarrow} alt="arrow" className='w-4 h-4 sm:w-5 sm:h-5' />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Companies