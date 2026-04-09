import React from 'react'
import Hero from './home/Hero'
import Philosophy from './home/Philosophy'
import Work from './home/Work'
import Stats from './home/Stats'
import FeaturedProjects from './projects/FeaturedProjects'

const Home = ({ addToRefs, bgRefs, contentRefs }) => {
  return (
    <>
      <Hero addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />
      <Philosophy addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />
      <Work addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />
      <Stats addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />
      <FeaturedProjects addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />
    </>
  )
}

export default Home


/*
Hero (emotion)
→ Philosophy (identity)
→ Work (proof)
→ Stats (trust)
→ Residences (product)
→ Lifestyle (emotion again)
→ Journal (depth)
→ CTA (conversion)

*/