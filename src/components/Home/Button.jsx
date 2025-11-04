import React from 'react'

const Button = (props) => {

  return (
  <button className='bg-[#19904C] px-6 py-3 flex  justify-center items-center cursor-pointer  rounded-[10px] font-archivo text-white text-lg font-medium hover:bg-[#147a3d] transition-colors whitespace-nowrap'>
                {props.text}
              </button>
  )
}

export default Button