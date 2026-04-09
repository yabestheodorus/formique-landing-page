import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)
const Stats = ({ addToRefs, contentRefs }) => {

  const bgRef = useRef(null)
  const sectionRef = useRef(null)



  // stats ref
  const clusterStatRef = useRef(null)
  const landStatRef = useRef(null)
  const unitStatRef = useRef(null)


  //stats ending number
  const clusterDeveloped = { start: 0, end: 15 }
  const landDeveloped = { start: 0, end: 25 }
  const residentialUnits = { start: 0, end: 250 }

  useGSAP(() => {
    gsap.to(bgRef.current, {
      y: 250, // controls parallax intensity (increase for stronger effect)
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        end: "top top",
        scrub: true, // smooth parallax sync with scroll
      },
    });

    const statScrollTrigger = {
      trigger: clusterStatRef.current,
      start: "bottom bottom",
      toggleActions: "play none none reverse"
    }
    gsap.to(clusterDeveloped, {
      start: clusterDeveloped.end,
      duration: 2,
      onUpdate: () => {
        clusterStatRef.current.textContent = Math.floor(clusterDeveloped.start) + "+";
      },
      scrollTrigger: statScrollTrigger
    });

    gsap.to(landDeveloped, {
      start: landDeveloped.end,
      duration: 2.2,
      onUpdate: () => {
        landStatRef.current.textContent = Math.floor(landDeveloped.start) + "Ha";
      },
      scrollTrigger: statScrollTrigger

    });

    gsap.to(residentialUnits, {
      start: residentialUnits.end,
      duration: 2.5,
      onUpdate: () => {
        unitStatRef.current.textContent = Math.floor(residentialUnits.start) + "+";
      },
      scrollTrigger: statScrollTrigger

    });

  })
  return (
    <section ref={sectionRef} className="relative w-full z-20 h-[50dvh]  font-clash ">
      <div className="flex relative w-full h-full overflow-hidden bg-red-200">

        <img
          // ref={(el) => addToRefs(el, bgRefs)}
          ref={bgRef}
          src="/images/community2.jpeg" className="absolute -translate-y-1/2 top-0 left-0 w-full h-[200%] object-cover object-center" />

        <div className="absolute inset-0 bg-black/40"></div>

        {/* text container  */}

        <div
          ref={(el) => addToRefs(el, contentRefs)}
          className="max-w-3/5 flex flex-col  p-4 relative mx-auto my-auto">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mt-20">

            <div>
              <p ref={clusterStatRef} className="font-title text-on-primary text-4xl font-semibold">15+</p>
              <p className="font-body text-on-primary/70 mt-2">Cluster Developments</p>
            </div>

            <div>
              <p ref={landStatRef} className="font-title text-on-primary text-4xl font-semibold">25 Ha</p>
              <p className="font-body text-on-primary/70 mt-2">Land Developed</p>
            </div>

            <div>
              <p ref={unitStatRef} className="font-title text-on-primary text-4xl font-semibold">250+</p>
              <p className="font-body text-on-primary/70 mt-2">Residential Units</p>
            </div>

            <div>
              <p className="font-title text-on-primary text-4xl font-semibold">2017</p>
              <p className="font-body text-on-primary/70 mt-2">Established</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Stats