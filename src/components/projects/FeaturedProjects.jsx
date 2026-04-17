import React, { useRef } from 'react'
import StarIcon from '../icons/StarIcon'
import { FaBed } from 'react-icons/fa';
import { BiSolidBath } from 'react-icons/bi';
import { MdOutlinePool, MdYard } from 'react-icons/md';
import { BsArrowReturnRight } from 'react-icons/bs';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
import { NavLink } from 'react-router-dom';


gsap.registerPlugin(ScrollTrigger, SplitText)

const FeaturedProjects = () => {


  const houseTypes = [
    {
      id: "aurelia-12x8",
      name: "Aurelia 12x8",

      landSize: "96 m²",
      buildingSize: "120 m²",
      status: "Available",
      highlights: [
        "Open living layout",
        "Natural lighting",
        "Private garden"
      ],
      image: "/images/aurelia.jpg",

      features: [
        <div className='flex items-center gap-x-2'> 3 <FaBed size={20} /></div>,
        <div className='flex items-center gap-x-2'> 2 <BiSolidBath size={20} /></div>,
        <div className='flex items-center gap-x-2'> 1 <MdYard size={20} /></div>
      ]
    },

    {
      id: "elara-15x15",
      name: "Elara 15x15",

      landSize: "225 m²",
      buildingSize: "280 m²",
      status: "Limited Units",
      highlights: [
        "Private pool",
        "Double height ceiling",
        "Spacious layout"
      ],
      image: "/images/elara.jpg",

      features: [
        <div className='flex items-center gap-x-2'> 4 <FaBed size={20} /></div>,
        <div className='flex items-center gap-x-2'> 3 <BiSolidBath size={20} /></div>,
        <div className='flex items-center gap-x-2'> 1 <MdOutlinePool size={20} /></div>
      ]
    },

    {
      id: "sorelle-10x12",
      name: "Sorelle 10x12",

      landSize: "120 m²",
      buildingSize: "95 m²",
      status: "Sold Out",
      highlights: [
        "Compact design",
        "Efficient space",
        "Minimalist layout"
      ],
      image: "/images/sorelle.jpg",

      features: [
        <div className='flex items-center gap-x-2'> 2 <FaBed size={20} /></div>,
        <div className='flex items-center gap-x-2'> 2 <BiSolidBath size={20} /></div>,
        <div className='flex items-center gap-x-2'> 1 <MdOutlinePool size={20} /></div>
      ]
    }
  ];

  const titleRef = useRef(null)


  useGSAP(() => {
    const splittedText = SplitText.create(titleRef.current, { type: 'lines' });

    gsap.from(splittedText.lines, {
      y: 60,
      rotationX: -40,
      opacity: 0,
      transformOrigin: "50% 50% -50",
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      },
      stagger: 0.2
    });
  }, { scope: titleRef });

  return (
    <section className='w-screen min-h-dvh h-auto bg-surface flex flex-col p-8'>

      <div className='w-full h-px bg-on-surface/10 mb-5' />

      <div className='w-full flex flex-col md:flex-row items-start border-b border-on-surface/10 pb-10 md:pb-36'>
        <div className='w-full md:w-5/12 flex items-center font-satoshi font-medium gap-x-2 text-primary'>
          <StarIcon />
          Our Designed Living
        </div>


        <div className=' flex flex-col gap-y-4 w-full md:w-7/12 max-w-xl font-satoshi text-4xl md:text-5xl font-medium leading-[1.2] '>
          <p ref={titleRef} className='overflow-hidden text-on-surface'>
            A quiet expression of craft, care, and a deep sense of human connection.
          </p>

          <div className='relative group mt-8 w-50 h-14'>
            <NavLink to={'/details'} className='group relative overflow-hidden px-8 py-4 bg-primary text-tertiary font-clash uppercase tracking-[0.2em] text-sm hover:text-white transition-colors duration-500 w-full h-full flex items-center justify-center'>
              <span className="relative z-10">View Residences</span>
              <div className="absolute inset-0 bg-secondary transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </NavLink>
          </div>
        </div>
      </div>


      {houseTypes.map((house) => (
        <NavLink to={'/details'} >
          <div
            key={house.id}
            className="group flex flex-col md:flex-row md:items-center justify-between border-b border-on-surface/10 hover:border-primary py-6 md:py-10 select-none cursor-pointer transition-colors duration-500"
          >

            <div className='w-full md:w-5/12 text-on-surface/40 group-hover:text-on-surface flex items-center gap-x-4 transition-colors duration-500' >
              <h2 className="text-2xl font-light font-clash uppercase tracking-tight">
                {house.name}
              </h2>
              <span className="text-sm font-clash mt-0.5 opacity-50">
                {house.landSize} / {house.buildingSize}
              </span>
            </div>

            <div className='w-full md:w-7/12 flex items-center gap-x-4 md:gap-x-8 pr-0 md:pr-4 mt-3 md:mt-0'>

              {/* Highlights — hidden on mobile to avoid overflow */}
              <div className="hidden md:flex items-center gap-x-3">
                {house.highlights.map((item, i) => (
                  <span key={i} className="text-[10px] border border-on-surface/10 px-3 py-1 rounded-full uppercase text-on-surface/40 group-hover:text-secondary group-hover:border-secondary transition-all duration-500 font-clash tracking-widest">
                    {item}
                  </span>
                ))}
              </div>

              {/* Features */}
              <div className="flex items-center gap-x-6 grow text-on-surface/30 group-hover:text-primary transition-colors duration-500">
                {house.features.map((feature, i) => (
                  <div key={i}>{feature}</div>
                ))}
              </div>

              <BsArrowReturnRight className='text-on-surface/20 group-hover:text-primary group-hover:translate-x-2 transition-all duration-500' />

            </div>

          </div>
        </NavLink>

      ))}

    </section>
  )
}

export default FeaturedProjects