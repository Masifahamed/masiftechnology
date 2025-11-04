import React, { useState } from 'react'
import Heading from './Heading'
import discussion from '../../assets/discussion1.png'

const LatestNews = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const newsData = [
        {
            featured: {
                image: discussion,
                title: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.",
                description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed nonummy nibh..."
            },
            items: [
                {
                    image: discussion,
                    title: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit",
                    description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed nonummy nibh..."
                },
                {
                    image: discussion,
                    title: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit",
                    description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed nonummy nibh..."
                }
            ]
        },
        {
            featured: {
                image: discussion,
                title: "Second slide featured news title",
                description: "Second slide featured news description goes here..."
            },
            items: [
                {
                    image: discussion,
                    title: "Second slide news item 1",
                    description: "Second slide first news item description..."
                },
                {
                    image: discussion,
                    title: "Second slide news item 2",
                    description: "Second slide second news item description..."
                }
            ]
        },
        {
            featured: {
                image: discussion,
                title: "Third slide featured news title",
                description: "Third slide featured news description goes here..."
            },
            items: [
                {
                    image: discussion,
                    title: "Third slide news item 1",
                    description: "Third slide first news item description..."
                },
                {
                    image: discussion,
                    title: "Third slide news item 2",
                    description: "Third slide second news item description..."
                }
            ]
        }
    ];

    const [heading, paragraph, circle] = [
        "font-archivo font-bold text-[#212121] leading-[100%] tracking-[0%] text-center text-3xl md:text-4xl lg:text-[50px]",
        "font-archivo font-semibold text-[#1E1E1E] leading-[33px] tracking-[2%] text-left text-lg md:text-xl lg:text-[25px]",
        "rounded-full h-3 w-3 md:h-4 md:w-4 lg:h-5 lg:w-5 bg-[#D6D6D6] cursor-pointer transition-all duration-300"
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % newsData.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + newsData.length) % newsData.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // // Auto slide every 5 seconds
    // React.useEffect(() => {
    //     const timer = setInterval(() => {
    //         nextSlide();
    //     }, 5000);
        
    //     return () => clearInterval(timer);
    // }, []);

    const currentNews = newsData[currentSlide];

    return (
        <section className='flex flex-col text-center px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full relative'>
            <Heading head="latest news" />
            
            <h1 className={heading}>News and Events</h1>
            
            {/* Carousel Container */}
            <div className='relative overflow-hidden'>
                {/* Slides */}
                <div 
                    className='flex transition-transform duration-500 ease-in-out'
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {newsData.map((slide, index) => (
                        <div 
                            key={index}
                            className='w-full flex-shrink-0'
                        >
                            {/* Main Content Grid */}
                            <div className='grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-10 mt-6 md:mt-8 lg:mt-10'>
                                
                                {/* Left Column - Featured News */}
                                <div className='flex flex-col gap-4 md:gap-6'>
                                    <div className='w-full overflow-hidden rounded-lg'>
                                        <img 
                                            src={slide.featured.image} 
                                            alt="discussion" 
                                            className='w-full h-auto object-cover aspect-[586/320]'
                                        />
                                    </div>
                                    <div className='text-left space-y-2 md:space-y-3'>
                                        <p className={paragraph}>
                                            {slide.featured.title}
                                        </p>
                                        <p className='font-archivo text-base md:text-lg text-[#1E1E1E] leading-relaxed'>
                                            {slide.featured.description}
                                        </p>
                                    </div>
                                </div>
                                
                                {/* Right Column - News List */}
                                <div className='flex flex-col gap-6 md:gap-8'>
                                    {slide.items.map((item, itemIndex) => (
                                        <div key={itemIndex} className='flex flex-col md:flex-row gap-4 md:gap-6 items-start'>
                                            <div className='w-full md:w-[45%] lg:w-[387px] overflow-hidden rounded-lg'>
                                                <img 
                                                    src={item.image} 
                                                    alt="discussion" 
                                                    className='w-full h-auto object-cover aspect-[387/235]'
                                                />
                                            </div>
                                            <div className='flex-1 text-left space-y-2 md:space-y-3'>
                                                <p className={paragraph}>
                                                    {item.title}
                                                </p>
                                                <p className='font-archivo text-base md:text-lg text-[#1E1E1E] leading-relaxed'>
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                {/* <button 
                    onClick={prevSlide}
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-200 hidden lg:block"
                    aria-label="Previous slide"
                >
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                 */}
                {/* <button 
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-200 hidden lg:block"
                    aria-label="Next slide"
                >
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button> */}
            </div>
            
            {/* Pagination Dots with Carousel Functionality */}
            <div className='flex gap-4 md:gap-5 mt-6 md:mt-8 lg:mt-10 mb-5 items-center justify-center'>
                {newsData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`rounded-full h-3 w-3 md:h-4 md:w-4 lg:h-5 lg:w-5 cursor-pointer transition-all duration-300 ${
                            index === currentSlide 
                                ? 'bg-[#19904C] transform scale-110' 
                                : 'bg-[#D6D6D6] hover:bg-[#aaaaaa]'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Mobile Navigation Buttons */}
            <div className='flex gap-4 justify-center lg:hidden'>
                <button 
                    onClick={prevSlide}
                    className="bg-[#19904C] text-white rounded-full p-3 shadow-lg hover:bg-[#147a3d] transition-colors duration-200"
                    aria-label="Previous slide"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                
                <button 
                    onClick={nextSlide}
                    className="bg-[#19904C] text-white rounded-full p-3 shadow-lg hover:bg-[#147a3d] transition-colors duration-200"
                    aria-label="Next slide"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button> 
            </div>
        </section>
    )
}

export default LatestNews