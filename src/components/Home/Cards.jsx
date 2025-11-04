import React from 'react'

const Cards = ({item,index}) => {
    const {img,text,content}=item
    const bordercolor=index === 1? "border-[#19904c]" : "border-gray-200"
  return (
    <div
  className={`flex flex-col sm:flex-row border-2 my-5 items-center sm:items-start gap-4 bg-white rounded-2xl p-4 sm:p-6 w-full max-w-[600px] h-auto sm:h-[180px] ${bordercolor}`}
>
  {/* SVG or image */}
  <div className="flex-shrink-0 p-4 sm:p-5 rounded-full bg-[#FEA528] flex justify-center items-center">
    <img
      src={img}
      alt="images is here"
      className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
    />
  </div>

  {/* Text content */}
  <div className="text-center sm:text-left w-full sm:w-[250px]">
    <h2 className="font-archivo font-semibold text-[18px] sm:text-[22px] text-[#1E1E1E] mb-2">
      {text}
    </h2>
    <p className="font-archivo font-normal text-[14px] sm:text-[16px] text-gray-600 wrap-anywhere lg:w-[400px] leading-relaxed">
      {content}
    </p>
  </div>
</div>

  )
}

export default Cards