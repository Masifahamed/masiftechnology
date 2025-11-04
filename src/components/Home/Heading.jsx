import React from 'react'

const Heading = (props) => {
  return (
    <div className='mt-5 flex justify-center items-center gap-5'>
        <div className='border-b-4 border-[#19904C] w-[50px] h-[1px] rounded-xl'></div>
        <div>
<p className='font-archivo font-medium lg:text-[25px] tracking-[0%] uppercase align-middle text-[#19904C] font-[500]'>
    {props.head}
</p>
        </div>
        <div className='border-b-4 border-[#19904C] w-[50px] h-[1px] rounded-xl'></div>
    </div>
  )
}

export default Heading