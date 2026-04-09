import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger, SplitText } from 'gsap/all';
import { BsDiamondFill } from 'react-icons/bs';

gsap.registerPlugin(ScrollTrigger, SplitText);

const ResidentDetail = () => {
  const containerRef = useRef(null);
  const imgRightContainer = useRef(null);


  useGSAP(() => {
    // Standard block fades for generic layouts
    const fadeElements = gsap.utils.toArray('.fg-fade-up');
    fadeElements.forEach((el) => {
      gsap.fromTo(el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Parallax logic for images
    const parallaxImages = gsap.utils.toArray('.fg-parallax');
    parallaxImages.forEach((img) => {
      gsap.fromTo(img,
        { scale: 1.05, y: -50 },
        {
          scale: 1,
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    // Elegant text line-parsing (split-lines)
    const splitElements = gsap.utils.toArray('.split-lines');
    splitElements.forEach((el) => {
      const splittedText = SplitText.create(el, { type: 'lines', mask: 'lines' });
      gsap.from(splittedText.lines, {
        y: 100,
        duration: 0.8,
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          toggleActions: 'play none none reverse'
        },
        stagger: 0.15,
        ease: 'power4.inOut'
      });
    });

    gsap.to(imgRightContainer.current, {
      y: 220,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: imgRightContainer.current,
        start: 'top 50%',
        scrub: true,
        toggleActions: 'play none none reverse'
      }
    });



  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="w-full min-h-screen bg-surface text-on-surface selection:bg-on-surface selection:text-surface px-4 md:px-8 pt-32 pb-0 font-satoshi">

      {/* HEADER / INTRO */}
      <div className="max-w-[100rem] text-center mx-auto px-4 md:px-8 mb-16 md:mb-24">
        <h1 className="text-md md:text-xl lg:text-[2rem] font-light tracking-tighter mb-6 leading-none split-lines">
          Aurelia Cluster
        </h1>
        <p className="text-md md:text-4xl text-center font-medium text-black max-w-2xl mx-auto leading-tight split-lines">
          A quiet terrace shaped by light, open proportions, and a seamless flow into the garden.
        </p>
      </div>

      {/* HERO IMAGE */}
      <div className="max-w-170 mx-auto px-4 md:px-8 mb-24 md:mb-32">
        <img
          src="/images/med7.jpeg"
          alt="Rusty House Exterior"
          className="w-full h-auto object-cover fg-parallax"
        />
      </div>

      {/* DETAILS SECTION */}
      <section className="border-t border-[#1C1C1C]/15 py-16 md:py-24 fg-fade-up">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            {/* Col 1 */}
            <div className="md:col-span-5">
              <span className="text-[11px] uppercase tracking-[0.15em] font-medium text-on-surface/60 flex items-center gap-2">
                <BsDiamondFill className="w-2 h-2 fill-current" />
                DETAILS
              </span>
            </div>
            {/* Col 2 */}
            <div className="md:col-span-7 flex flex-col">
              <h2 className="text-3xl lg:text-4xl font-medium tracking-tight leading-[1.2] mb-12 split-lines">
                Located in Indonesia, Aurelia  exemplifies modern tropical minimalism.
              </h2>
              <div className="flex flex-col font-light text-on-surface leading-relaxed space-y-8 fg-fade-up">
                <div>
                  <h4 className="border-b border-on-surface/15 pb-2 mb-4 font-medium uppercase tracking-widest text-[11px] text-on-surface/60">Ventilation</h4>
                  <a href="#" className="block hover:opacity-50 transition-opacity">Passive Cross-Breeze Systems</a>
                </div>
                <div>
                  <h4 className="border-b border-on-surface/15 pb-2 mb-4 font-medium uppercase tracking-widest text-[11px] text-on-surface/60">Materials</h4>
                  <a href="#" className="block hover:opacity-50 transition-opacity">Locally Sourced Teak & Exposed Concrete</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="border-t border-[#1C1C1C]/15 py-16 md:py-24 fg-fade-up">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            <div className="md:col-span-5">
              <span className="text-[11px] uppercase tracking-[0.15em] font-medium text-[#1C1C1C]/60 flex items-center gap-2">
                <BsDiamondFill className="w-2 h-2 fill-current" />
                OVERVIEW
              </span>
            </div>
            <div className="md:col-span-7 flex flex-col">
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight leading-[1.1] mb-12 split-lines">
                A seamless fusion of tropical nature and brutalist geometry
              </h2>
              <div className="text-lg font-light text-on-surface/80 leading-relaxed split-lines">
                Situated within South Jakarta's lush suburban enclave, the cluster provides a tranquil retreat from urban density. The masterplan has been thoughtfully structured to prioritize cross-ventilation, maximizing natural light while mitigating the harsh equatorial sun through deep overhanging eaves and passive cooling systems.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGGERED IMAGE GALLERY */}
      <section className="py-8 md:py-16">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-start">
            <div className="md:col-span-6 md:col-start-2 lg:col-span-5 overflow-hidden rounded-sm fg-fade-up relative aspect-4/5 mt-0 md:mt-24">
              <img src="/images/living1.jpeg" className="w-full h-[120%] object-cover absolute top-0 fg-parallax" alt="Living Room" />
            </div>
            <div ref={imgRightContainer} className="md:col-span-4 md:col-start-8 lg:col-start-8 overflow-hidden rounded-sm fg-fade-up relative aspect-3/4 mt-12 md:mt-0">
              <img src="/images/living2.jpeg" className="w-full h-[120%] object-cover absolute top-0 fg-parallax" alt="Interior Detail" />
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SECTION */}
      <section className="border-t border-[#1C1C1C]/15 py-16 md:py-24 fg-fade-up">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            <div className="md:col-span-5">
              <span className="text-[11px] uppercase tracking-[0.15em] font-medium text-on-surface/60 flex items-center gap-2">
                <BsDiamondFill className="w-2 h-2 fill-current" />
                ARCHITECTURE
              </span>
            </div>
            <div className="md:col-span-7 flex flex-col">
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight leading-[1.1] mb-12 split-lines">
                Hyper-ventilated open-plan architecture
              </h2>
              <div className="text-lg font-light text-[#1C1C1C]/80 leading-relaxed split-lines">
                A standout feature of each villa is the massive floor-to-ceiling accordion glass partition system that opens the main living spaces directly to a private central courtyard and plunge pool. This layout dissolves the boundary between indoors and outdoors, deeply resonating with the traditional Indonesian pendopo concept while maintaining an ultra-minimalist aesthetic.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-on-surface/15 py-12 md:py-24">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 fg-fade-up">
          <div className="text-left">
            <h3 className="text-3xl md:text-5xl lg:text-7xl font-light tracking-tight mb-2">Formique Residence</h3>
            <a href="#" className="text-lg md:text-2xl font-light opacity-60 hover:opacity-100 transition-opacity">sanctuary@formique.inc</a>
          </div>
          <div className="text-right text-[11px] uppercase tracking-[0.15em] font-medium text-on-surface/60 space-y-2 lg:text-left lg:whitespace-nowrap">
            <p>ARCHITECT: Formique</p>
            <p>PHOTOGRAPHER: John + Doe</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ResidentDetail;