import React, { useEffect, useRef, useState } from 'react'
import StarIcon from '../icons/StarIcon'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)
const Philosophy = ({ addToRefs, contentRefs }) => {


  const [screenRatio, setScreenRatio] = useState(window.innerWidth / window.innerHeight)

  const centerImgRef = useRef(null)
  const gridContainerRef = useRef(null)


  useEffect(() => {
    const handleResize = () => {
      setScreenRatio(window.innerWidth / window.innerHeight)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const targetScale = () => {
    if (!centerImgRef.current) return null
    const img = centerImgRef.current

    const scaleX = window.innerWidth / img.clientWidth
    const scaleY = window.innerHeight / img.clientHeight

    return Math.max(scaleX, scaleY)
  }

  // animate the title
  const titleRef = useRef(null)


  useGSAP(() => {

    const splittedText = SplitText.create(titleRef.current, { type: 'lines', mask: "lines" })

    gsap.from(splittedText.lines, {
      y: 100,
      duration: 0.5,
      scrollTrigger: {
        trigger: titleRef.current,
        start: 'top bottom',
        toggleActions: 'play none none reverse'
      },
      stagger: 0.2,
      ease: 'power4.inOut',

    })
  })

  // animate the image gallery
  useGSAP(() => {
    if (gridContainerRef.current && targetScale()) {


      gsap.set(gridContainerRef.current, {
        transformOrigin: "center center"
      })
      gsap.set(centerImgRef.current, {
        transformOrigin: "center center"
      })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: gridContainerRef.current,
          start: "bottom 90%",
          end: "+=2000",
          scrub: 1,
          pin: true, // Keeps the grid fixed while scrolling
          pinSpacing: true,
          invalidateOnRefresh: true // Crucial: Recalculates the scale function on window resize
        }
      })

      timeline.to(gridContainerRef.current, {
        scale: targetScale(), // Pass the function here
        ease: "none",
      });



      //sliding images as zoom proceeds
      timeline.to(".slide-left", {
        x: -70
      }, "<")

      timeline.to(".slide-right", {
        x: 70
      }, "<")

      timeline.to(".slide-top", {
        y: -70
      }, "<")

      timeline.to(".slide-bottom", {
        y: 70
      }, "<")

    }
  });

  return (
    <section className="bg-surface w-screen overflow-hidden">

      <div ref={(el) => addToRefs(el, contentRefs)} className='w-full grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 p-8 md:p-28 z-20' >

        {/* empty space */}
        <div className='md:col-span-1 '>&nbsp;</div>

        <div ref={titleRef} className='md:col-span-3 font-clash text-fluid-display font-medium'>Intentional <br />   Vision of <br /> Living</div>

        <div className='md:col-span-1 flex font-satoshi font-medium md:justify-end items-start gap-x-2 text-primary'>
          <StarIcon />
          Philosophy
        </div>

        <div className='md:col-span-3 font-satoshi text-md font-normal max-w-xl text-on-surface/60'>We approach architecture as a balance between structure and emotion. Every line has purpose. Every space invites living. Every material is chosen with care, responding to light, texture, and scale. We design spaces that breathe—where functionality meets poetry, and each corner holds a quiet narrative. Architecture, for us, is not just about building, but about creating environments that resonate, adapt, and inspire those who inhabit them.</div>

      </div>

      <div ref={gridContainerRef} className="grid grid-cols-18 mt-24 space-y-4 md:px-48 max-w-full max-h-screen">

        <div className='slide-left slide-top w-full row-span-6 flex items-end justify-end col-span-6 p-2'>
          <img src="/images/dining1.jpeg" className="self-end w-3/4 h-96 object-cover object-center" />

        </div>

        <div className='slide-top row-span-3 col-span-12 p-2'>
          <img src="/images/med1.jpeg" className="w-7/12 h-70 object-cover object-center" />
        </div>

        <div className='flex items-center  gap-6  row-span-3 col-span-12 '>
          <img
            ref={centerImgRef}
            src="/images/living2.jpeg" className={`w-1/2 h-auto object-cover object-center`}
            style={{ aspectRatio: screenRatio }} />
          <img

            src="/images/lamp2.jpeg" className="slide-right w-1/2 h-auto object-cover object-center"
            style={{ aspectRatio: screenRatio }}
          />
        </div>

        <div className='flex  gap-6 items-start  row-span-3 col-span-18  p-2'>
          <img src="/images/door2.jpeg" className="slide-left slide-bottom w-1/3 h-70 object-cover object-center" />
          <img src="/images/window2.jpeg" className="slide-bottom w-1/3 h-70 object-cover object-center" />
          <img src="/images/bedroom1.jpeg" className="slide-right slide-bottom w-1/3 h-36 object-cover object-center" />
        </div>


      </div>

    </section>
  )
}

export default Philosophy