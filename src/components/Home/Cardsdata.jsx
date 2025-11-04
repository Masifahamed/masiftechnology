import React from 'react'
import Cards from './Cards'
import { cardscontainer } from '../../utils/constant'


const Cardsdata = () => {
  return (
    <section className="lg:mx-20 lg:my-10  lg:gap-5 lg:grid lg:grid-cols-2 sm:grid sm:grid-cols-1 md:grid md:grid-cols-2 justify-center items-center md:gap-10 sm:gap-6">
      {cardscontainer.map((item, index) => (
        <Cards key={index} item={item} index={index} />
      ))}
    </section>
  )
}

export default Cardsdata