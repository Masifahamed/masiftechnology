import React, { useEffect, useState } from 'react'
import { icons } from '../utils/constant'
import Button from './Home/Button'
import { useRef } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const design = 'text-sm md:text-[18px] font-archivo leading-[100%] tracking-[2%] font-[400]'
  const headerref = useRef(null)
  
  const stickyheaderfunction = () => {
    window.addEventListener('scroll', () => {
      if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        headerref.current.classList.add('sticky-navbar')
      } else {
        headerref.current.classList.remove('sticky-navbar')
      }
    })
  }

  useEffect(() => {
    stickyheaderfunction()
    return () => window.removeEventListener('scroll', stickyheaderfunction)
  }, [])

  return (
    <>
      {/* Top Info Bar */}
      <div className='bg-[#19904C] text-white py-2 px-4 h-[54px] justify-center items-center '>
        <div className='container mx-auto'>
          <div className='flex flex-col md:flex-row justify-around items-center gap-2 md:gap-0'>
            {/* Location & Email */}
            <div className='flex flex-col sm:flex-row gap-4 sm:gap-[40px]'>
              <div className='flex items-center gap-2'>
                <img src={icons.location} alt="location" className='w-5 h-5 md:w-[25px] md:h-[25px]' />
                <p className={`${design} text-xs md:text-base`}>
                  160/3, Kamarajar Road, Madurai - 625 009
                </p>
              </div>
              <div className='flex items-center gap-2'>
                <img src={icons.mailicon} alt="email" className='w-5 h-5 md:w-[25px] md:h-[25px]' />
                <p className={design}>info@gmail.com</p>
              </div>
            </div>
            
            {/* Phone */}
            <div className='flex items-center gap-2'>
              <img src={icons.phone} alt="phonecall" className='w-5 h-5 md:w-[25px] md:h-[25px]'/>
              <p className={design}>+91 98940 94852</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div ref={headerref} className='bg-white  transition-all duration-300'>
        <div className='container mx-auto px-4'>
          <div className='flex justify-between items-center py-4'>
            
            {/* Desktop Navigation - Now positioned on left */}
            <nav className='hidden lg:flex items-center gap-8 xl:gap-12'>
              <ul className='flex gap-6 xl:gap-8 text-lg font-archivo items-center font-medium'>
                <li className='text-[#19904C] hover:text-[#19904C] cursor-pointer'>Home</li>
                <li className='text-gray-700 hover:text-[#19904C] cursor-pointer'>About us</li>
                <li className='text-gray-700 hover:text-[#19904C] cursor-pointer'>Schemes</li>
                <li className='text-gray-700 hover:text-[#19904C] cursor-pointer'>Careers</li>
                <li className='text-gray-700 hover:text-[#19904C] cursor-pointer'>Gallery</li>
                <li className='text-gray-700 hover:text-[#19904C] cursor-pointer'>FAQ</li>
              </ul>
            </nav>

            {/* Contact Button - Positioned on right for desktop */}
            <div className='hidden lg:block'>
              <Button text="Contact Us"/>
            </div>

            {/* Mobile Menu Button - Visible on mobile/tablet */}
            <button 
              className='lg:hidden p-2 z-50 cursor-pointer'
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className='w-6 h-6 flex flex-col justify-center'>
                <div className={`w-6 h-0.5 bg-green-700 mb-1.5 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
                <div className={`w-6 h-0.5 bg-green-700 mb-1.5 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`w-6 h-0.5 bg-green-700 transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
              </div>
            </button>
          </div>
           
          {/* Mobile Navigation */}
          <div className={`lg:hidden bg-white transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <ul className='flex flex-col gap-2 text-lg font-archivo font-medium pb-4 text-center'>
              <li className='text-[#19904C] py-2 px-4 '>Home</li>
              <li className='text-gray-700 hover:text-[#19904C] cursor-pointer py-2 px-4'>About us</li>
              <li className='text-gray-700 hover:text-[#19904C] cursor-pointer py-2 px-4'>Schemes</li>
              <li className='text-gray-700 hover:text-[#19904C] cursor-pointer py-2 px-4'>Careers</li>
              <li className='text-gray-700 hover:text-[#19904C] cursor-pointer py-2 px-4'>Gallery</li>
              <li className='text-gray-700 hover:text-[#19904C] cursor-pointer py-2 px-4'>FAQ</li>
              <li className='py-2 px-4 flex items-center justify-center'>
                <Button text="Contact Us"/>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar