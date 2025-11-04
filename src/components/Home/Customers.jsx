import React from 'react'
import leftcircle from "../../assets/leftcircle.png"
import rightcircle from '../../assets/rightcircle.png'
import design from '../../assets/design.png'
import Accesscustomers from './Accesscustomers'

const Customers = () => {
    
  return (
    <section className={`flex justify-center items-center px-4 sm:px-6 lg:px-10 py-8 lg:py-10 mx-4 sm:mx-6 lg:mx-10`}>
        <div className='w-full max-w-[1504px] bg-[#19904C] relative rounded-[20px] flex justify-center items-center overflow-hidden min-h-[200px] sm:min-h-[230px] lg:h-[279px]'>
            {/* Background Images */}
            <img 
                src={leftcircle} 
                alt="leftcircle" 
                className='absolute left-0 top-0 w-1/3 sm:w-1/4 lg:w-auto max-w-[300px]'
            />
            <img 
                src={rightcircle} 
                alt="rightcircle" 
                className='absolute right-0 bottom-0 w-1/3 sm:w-1/4 lg:w-auto max-w-[300px]'
            />
            <img 
                src={design} 
                alt="bg design" 
                className='absolute bottom-0 w-full sm:w-4/5 lg:w-auto max-w-[500px]'
            />
            
            {/* Content Container */}
            <div className='w-full max-w-[1070px] mx-4 sm:mx-6 lg:mx-0 rounded-[32px] bg-[#3D544D3D] z-10 flex justify-center items-center p-10 sm:p-6 lg:p-8 min-h-[150px] sm:min-h-[180px] lg:h-[216px]'>
                <Accesscustomers />
            </div>
        </div>
    </section>
  )
}

export default Customers