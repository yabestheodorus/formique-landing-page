import React from 'react'
import StarIcon from '../icons/StarIcon'

const Work = ({ addToRefs, contentRefs }) => {
  return (
    <section className='relative w-full z-20 bg-surface'>

      <div className='w-full grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 p-8 md:p-28 z-20' ref={(el) => addToRefs(el, contentRefs)}>



        <div className='md:col-span-1  flex font-satoshi font-medium md:justify-end items-start gap-x-2 text-primary'>
          <StarIcon />
          Works
        </div>

        <div className='md:col-span-3   font-satoshi text-md font-normal max-w-xl text-on-surface/60'>Our work reflects a consistent commitment to clarity, precision, and livability. Across each residential cluster, we translate design principles into built environments that respond to real needs—efficient layouts, thoughtful circulation, and enduring material choices. From compact homes for young families to larger residences within curated communities, every project is approached with the same discipline: to create spaces that feel intentional, balanced, and quietly refined. The result is not just a collection of houses, but cohesive neighborhoods where architecture supports everyday life with subtle elegance and lasting value.</div>

      </div>

    </section>
  )
}

export default Work