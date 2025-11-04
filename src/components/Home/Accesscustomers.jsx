import React from 'react'
import { achivement } from '../../utils/constant'
import People from './People'

const Accesscustomers = () => {
  return (
    <>
     {
        achivement.map((item,index)=>(
            <People key={index} item={item} index={index}/>
        ))}
    </>
  )
}

export default Accesscustomers