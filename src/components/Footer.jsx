import React from 'react'
import locat from '../assets/locat.png'
import Phonecall from '../assets/Vector.png'
import whatsapp from '../assets/whatsapp.png'
import emailbox from '../assets/emailbox.png'
const Footer = () => {
    return (
        <>
        <section className='bg-[#19904C1A] flex flex-col lg:flex-row gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12'>
    {/* Company Description */}
    <div className='w-full lg:w-1/4'>
        <p className='font-archivo font-[400] text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#2C2C2C] text-justify'>
            Sri Mangalam Chits, a trusted name with over
            30 years of experience in the financial sector, is
            dedicated to providing secure, transparent, and
            flexible chit fund solutions tailored to meet the
            diverse needs of individuals and businesses alike
        </p>
    </div>
    
    {/* Quick Links */}
    <div className='flex flex-col gap-4 sm:gap-5 w-full lg:w-1/5'>
        <h1 className='font-poppins font-semibold text-[20px] sm:text-[22px] lg:text-[25px] text-[#19904C] leading-[100%]'>
            Quick Link
        </h1>
        <ul className='font-archivo font-medium text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] sm:leading-[150%] tracking-[2%] text-[#2C2C2C] list-none flex flex-col gap-2 sm:gap-3'>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>Home</li>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>About us</li>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>Schemes</li>
            <li className='text-[#19904C] font-semibold cursor-pointer'>Careers</li>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>Gallery</li>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>FAQ</li>
        </ul>
    </div>
    
    {/* Our Policy */}
    <div className='flex flex-col gap-4 sm:gap-5 w-full lg:w-1/5'>
        <h1 className='font-poppins font-semibold text-[20px] sm:text-[22px] lg:text-[25px] text-[#19904C] leading-[100%]'>
            Our Policy
        </h1>
        <ul className='font-archivo font-medium text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] sm:leading-[150%] tracking-[2%] text-[#2C2C2C] list-none flex flex-col gap-2 sm:gap-3'>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>Privacy Policy</li>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>Refund Policy</li>
            <li className='hover:text-[#19904C] cursor-pointer transition-colors'>Terms and conditions</li>
        </ul>
    </div>
    
    {/* Contact Info */}
    <div className='flex flex-col gap-4 sm:gap-5 w-full lg:w-2/5'>
        <h1 className='font-poppins font-semibold text-[20px] sm:text-[22px] lg:text-[25px] text-[#19904C] leading-[100%]'>
            Contact Info
        </h1>
        <ul className='font-archivo font-medium text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] sm:leading-[150%] tracking-[2%] text-[#2C2C2C] list-none flex flex-col gap-3 sm:gap-4'>
            <li className='flex gap-2 sm:gap-3 items-start'>
                <img src={locat} alt="location" className='w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0' />
                <p className='leading-[22px] sm:leading-[24px]'>
                    Sri Mangalam Chits Pvt Ltd,<br />
                    160/3, Kamarajar Salai<br />
                    Madurai - 625 001
                </p>
            </li>
            <li className='flex gap-2 sm:gap-3 items-center'>
                <img src={Phonecall} alt="phonecall" className='w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0' />
                <p>+91 98765 43210</p>
            </li>
            <li className='flex gap-2 sm:gap-3 items-center'>
                <img src={whatsapp} alt="whatsapp" className='w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0' />
                <p>+91 98765 43210</p>
            </li>
            <li className='flex gap-2 sm:gap-3 items-center'>
                <img src={emailbox} alt="emailbox" className='w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0' />
                <p>info@gmail.com</p>
            </li>
        </ul>
    </div>
    </section>
    
    </>
    )
}

export default Footer