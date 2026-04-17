import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger)

const Hero = ({ addToRefs, bgRefs, contentRefs }) => {

  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)



  useGSAP(() => {
    if (!sectionRef.current ||
      !bgRefs.current ||
      !titleRef.current ||
      !subtitleRef.current) return;

    const splittedTitle = SplitText.create(titleRef.current,
      { type: 'chars' }
    )

    const timeline = gsap.timeline()
    timeline.from(splittedTitle.chars, {
      opacity: 0,
      y: 100,
      rotateX: '180deg',
      // rotateZ: '120deg',
      duration: 0.5,
      stagger: 0.03
    })

    timeline.from(subtitleRef.current, {
      y: 100,
      opacity: 0,
      duration: 0.5
    }, "-=0.5")

    gsap.to(bgRefs.current, {
      y: 450, // controls parallax intensity (increase for stronger effect)
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true, // smooth parallax sync with scroll
      },
    });



  });

  return (
    <section ref={sectionRef} className="h-dvh md:h-[150dvh] font-clash">
      <div className="flex relative w-full h-full overflow-hidden">

        <img
          ref={(el) => addToRefs(el, bgRefs)}
          src="/images/hero.png" className="absolute top-0 left-0 w-full h-[120%] object-top" />

        <div className="absolute inset-0 bg-black/30"></div>

        {/* text container  */}

        <div
          ref={(el) => addToRefs(el, contentRefs)}
          className="max-w-full md:max-w-3/5 flex flex-col bottom-6 left-4 md:bottom-12 md:left-16 p-4 absolute">
          <h1 ref={titleRef} className="font-title text-on-primary text-fluid-hero leading-[0.9] tracking-[-0.02em] font-semibold ">
            Designed<br />for Living
          </h1>
          <p ref={subtitleRef} className="font-accent text-md uppercase tracking-[0.2em] text-secondary mt-6 ">
            Comfort in every detail.
          </p>
          <p className="font-body text-fluid-lg leading-[1.4] text-tertiary my-10 md:my-48 max-w-2xl font-satoshi">
            We design contemporary residential spaces that balance form and function,
            creating environments that feel both refined and deeply livable. Each project
            reflects a commitment to material honesty, spatial clarity, and timeless
            architectural expression.
          </p>




        </div>
      </div>
    </section>
  );
};

export default Hero;