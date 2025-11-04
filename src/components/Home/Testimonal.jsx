import React from 'react'
import Heading from './Heading'
import thinking from '../../assets/thinking.png'
import user1 from '../../assets/user1.png'
import user2 from '../../assets/user2.png'
import rating from '../../assets/rating.png'

const Testimonal = () => {

    const [heading, subhead, para] = ["font-urbanist font-[700] font-bold text-[20px] leading-[26px] text-[#0A4036] align-middle", "font-urbanist font-[500] font-medium text-[20px] leading-[20px] text-[#999999] align-middle", "font-urbanist font-[500] font-medium text-[18px] leading-[26px] text-[#666666] align-middle"]
    return (
        <section className='lg:flex items-center justify-center md:justify-center sm:justify-center lg:gap-4 md:gap-8 sm:gap-5 me-15 mb-5 md:grid md:grid-cols-2 sm:grid sm:grid-cols-1'>
            <div className='flex gap-10 flex-col w-[500px] justify-center items-center'>
                <Heading head="Our Testimonials" />
                <h1 className='uppercase ms-15 font-archivo font-[700] font-bold text-[50px] leading-[100%] tracking-[0%]'>Hear Directly from Our Community</h1>
                <p className='ms-15 ' >Our customers' words reflect the trust, satisfaction, and long-
                    term relationships we’ve built over the years</p>
            </div>
            <div className='bg-[#EAF3F2] w-[530px] h-[380px] rounded-[20px] mb-10 me-10'>
                <div className='ps-10 pt-10 relative'>
                    <div className='flex gap-20'>
                        <div className='flex'>
                            <img src={thinking} alt="thinkimage" className='z-1 w-20 h-20 ' />
                            <img src={user1} alt="user1" className='z-2 w-20 h-20  absolute left-25' />
                        </div>
                        <div className='flex flex-col text-left justify-center mb-5'>
                            <h3 className={heading}>Kate Barton</h3>
                            <h5 className={subhead}>Founder and CEO</h5>
                        </div>
                    </div>
                </div>
                <div className='ps-10 flex flex-col wrap-anywhere gap-5 mt-10 pe-5'>
                    <p className={para}>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud</p>
                    <div className='flex gap-2'>
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                    </div>
                </div>
            </div>
            <div className='bg-[#EAF3F2] w-[520px] h-[380px] rounded-[20px] mb-10 '>
                <div className='ps-10 pt-10 relative'>
                    <div className='flex gap-20'>
                        <div className='flex'>
                            <img src={thinking} alt="thinkimage" className='z-1 w-20 h-20 ' />
                            <img src={user2} alt="user1" className='z-2 w-20 h-20  absolute left-25' />
                        </div>
                        <div className='flex flex-col text-left justify-center mb-5'>
                            <h3 className={heading}>Tom Hurley</h3>
                            <h5 className={subhead}>Content Creator</h5>
                        </div>
                    </div>
                </div>
                <div className='ps-10 flex flex-col gap-5 mt-10 wrap-anywhere pe-5'>
                    <p className={para}>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud</p>
                    <div className='flex gap-2'>
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                        <img src={rating} alt="rating" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonal