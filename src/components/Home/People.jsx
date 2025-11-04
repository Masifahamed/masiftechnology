import React from 'react'

const People = ({ item, index }) => {
  const { imgurl, title, catogery } = item
  const [titlestyle, parastyle] = [
    "font-archivo font-bold text-white text-center leading-[1.1] text-4xl md:text-[50px] lg:text-[64px] tracking-[0%]",
    "font-archivo font-bold text-white text-center text-base md:text-[20px] leading-[1.3] tracking-[0%]"
  ]
  
  const borderdesign = index === 3 ? "border-none" : "border-r-2 border-[#FFFFFF40] h-20 lg:pe-10 lg:m-5 md:pe-8"

  return (
    <div className={`flex flex-col justify-center items-center text-center text-white ${borderdesign} px-2 md:px-4`}>
      {/* Image */}
      <div className='mb-2 md:mb-4'>
        <img 
          src={imgurl} 
          alt="customers" 
          className='w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain'
        />
      </div>
      
      {/* Title */}
      <div className='mb-1 md:mb-2'>
        <h1 className={titlestyle}>{title}</h1>
      </div>
      
      {/* Category */}
      <div>
        <p className={parastyle}>{catogery}</p>
      </div>
    </div>
  )
}

export default People