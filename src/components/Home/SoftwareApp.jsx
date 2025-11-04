import React from 'react'
import GooglePlay from '../../assets/GooglePlay.png'
import AppStore from '../../assets/AppStore.png'
import groupphone from '../../assets/groupphone.png'
import bgdesign from '../../assets/bgdesign.png'
import softwarebg from '../../assets/softwarebg.png'
import groupchat from '../../assets/groupchat.png'
import arrowmark from '../../assets/arrowmark.png'
import security from '../../assets/security.png'
const SoftwareApp = () => {
    return (
        <section className='m-4 sm:m-5 lg:m-7 px-4 sm:px-6 lg:px-0'>
    <div className='rounded-[20px] w-full max-w-[1250px] h-auto min-h-[400px] sm:min-h-[500px] lg:h-[614px] relative flex flex-col lg:flex-row bg-gradient-to-r from-[#904519] to-[#C03600] z-3 overflow-hidden justify-center items-center mx-auto'>
        {/* Content Section */}
        <div className='p-6 sm:p-8 lg:ps-10 w-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 lg:gap-8 text-center lg:text-left order-2 lg:order-1'>
            <h1 className='font-archivo font-semibold text-[28px] sm:text-[40px] lg:text-[51px] text-white leading-[110%] sm:leading-[100%] tracking-[0%]'>
                Mobile Software Application <br className='hidden sm:block' />
                Digi app
            </h1>
            <p className='font-archivo font-regular text-[16px] sm:text-[18px] lg:text-[20px] leading-[24px] sm:leading-[28px] lg:leading-[33px] text-white tracking-[2%] wrap-anywhere'>
                With the Chit.Biz Customer App, you can conveniently access your chit groups,
                monitor your payment schedules, receive realtime updates, and stay fully informed
                about auctions and returns — all from the comfort of your mobile phone.
            </p>
            <div className='flex gap-3 sm:gap-4 justify-center lg:justify-start z-4'>
                <img 
                    src={GooglePlay} 
                    alt="google play" 
                    className='w-[120px] sm:w-[140px] lg:w-auto h-auto'
                />
                <img 
                    src={AppStore} 
                    alt="App Store" 
                    className='w-[120px] sm:w-[140px] lg:w-auto h-auto'
                />
            </div>
        </div>

        {/* Phone Images Section */}
        <div className='relative w-full lg:w-1/2 flex justify-center items-center order-1 lg:order-2 pt-6 lg:pt-0'>
            <img 
                src={groupphone} 
                alt="groupphone" 
                className='mt-4 lg:mt-10 w-[280px] sm:w-[400px] lg:w-[1000px] lg:max-h-[1000px]  sm:max-h-[400px] p-4 lg:p-17 z-3'
            />
            
            {/* Floating Elements - Hidden on mobile & tablet, visible on desktop */}
            <img 
                src={groupchat} 
                alt="group chat" 
                className='hidden lg:block absolute bottom-30 right-117 w-50 z-4'
            />
            <img 
                src={arrowmark} 
                alt="arrow mark" 
                className='hidden lg:block absolute bottom-60 right-140 z-4'
            />
            <img 
                src={security} 
                alt="security" 
                className='hidden lg:block absolute right-5 top-25 z-4'
            />
        </div>

        {/* Background Elements */}
        <img 
            src={softwarebg} 
            alt="background design" 
            className='absolute bottom-0 z-1 w-full h-auto'
        />
        <img 
            src={bgdesign} 
            alt="bg design" 
            className='absolute right-0 top-0 w-[200px] sm:w-[300px] lg:w-[474px] h-auto lg:h-[317px] z-1'
        />
    </div>
</section>
    )
}

export default SoftwareApp