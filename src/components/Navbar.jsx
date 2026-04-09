import { useGSAP } from '@gsap/react'
import React, { useRef, useState } from 'react'
import HamburgerIcon from './icons/HamburgerIcon'
import gsap from 'gsap'
import { useNavigate } from 'react-router-dom'

const Navbar = ({ bgRefs, contentRefs }) => {

  const navMenu = [
    { title: "Home", path: "/" },
    { title: "Residences", path: "/details" },
    { title: "About", path: "/about" },
    { title: "Contact", path: "/contact" },
  ]

  const navSubMenu = [
    "Instagram",
    "Youtube",
    "Tiktok",
  ]

  useGSAP(() => {
    gsap.set(fullNavbarRef.current, {
      y: "-120%",
      rotation: 0,
      transformOrigin: "left top"
    });
  })
  const [isOpen, setIsOpen] = useState(false)

  const navItemBottomBorderRef = useRef([])
  const fullNavbarRef = useRef(null)
  const navigate = useNavigate()

  const handleToggleMenu = (callback) => {
    if (!fullNavbarRef.current || !bgRefs.current || !contentRefs.current) {
      return;
    }




    const nextState = !isOpen; // 👈 calculate first


    if (nextState) {

      const timeline = gsap.timeline()
      // 1. Background black panel entry
      timeline.to(fullNavbarRef.current, {
        y: "-15%",
        rotation: 10,
        scale: 1.1,
        opacity: 1,
        duration: 1.2,
        ease: "power2.inOut"
      });

      // 1a. Reset content state before opening
      gsap.set('.menu-container', {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 1,
        rotation: 0,
      })

      // 2. Menu content entry (Sync with background tilt)
      timeline.to('.menu-container', {
        scale: 1.1,
        opacity: 1,
        rotation: 0,
        duration: 1.2,
        ease: "power2.inOut",
      }, "<"); // Starts at the same time as background

      // 3. Navbar menu links stagger
      timeline.to('.navbarMenu', {
        y: 0,
        duration: 0.5,
        ease: "power2.inOut",
        stagger: 0.05
      }, '-=0.5');


      // 🟢 ALL backgrounds
      gsap.to(bgRefs.current, {
        rotation: 10,
        scale: 1.4,
        x: "-15%",
        y: "5%",
        transformOrigin: "left top",
        ease: "power2.inOut",
        duration: 1.2
      })

      // 🔵 ALL content
      gsap.to(contentRefs.current, {
        rotation: 10,
        scale: 1.1,
        x: "-15%",
        y: "5%",
        transformOrigin: "left top",
        ease: "power2.inOut",
        duration: 1.2
      });



    } else {

      const timeline = gsap.timeline();




      timeline.to('.navbarMenu', {
        y: 100,
        duration: 0.5,
        ease: "power2.inOut",
        stagger: 0.05
      });

      timeline.to('.menu-container', {
        opacity: 0,
        scale: 1,
        duration: 0.5,
        ease: "power2.inOut",
      });

      timeline.to(fullNavbarRef.current, {
        y: "-120%",
        rotation: 0,
        scale: 1,
        duration: 1.2,
        ease: "power2.inOut",
        onComplete: () => {
          if (callback && typeof callback === 'function') {
            callback();
          }
        }
      }, "<");

      gsap.to(contentRefs.current, {
        rotation: 0,
        scale: 1,
        x: 0,
        y: 0,
        transformOrigin: "left top",
        ease: "power2.inOut",
        duration: 1.2
      });

      gsap.to(bgRefs.current, {
        rotation: 0,
        scale: 1,
        x: 0,
        y: 0,
        transformOrigin: "left top",
        ease: "power2.inOut",
        duration: 1.2
      });
    }

    setIsOpen((prev) => !prev)
  }

  const handleNavigation = (path) => {
    if (path === "#") return;
    handleToggleMenu(() => {
      navigate(path);
    });
  }


  const handleMenuMouseEnter = (i) => {
    const el = navItemBottomBorderRef.current[i];
    if (el) {
      gsap.killTweensOf(el); // kill any previous tweens
      gsap.to(el, {
        width: '100%',
        duration: 0.5,
        ease: 'power2.out'
      });
    }
  }

  const handleMenuMouseLeave = (i) => {
    const el = navItemBottomBorderRef.current[i];
    if (el) {
      gsap.killTweensOf(el); // kill any previous tweens
      gsap.to(el, {
        width: '0%',
        duration: 0.5,
        ease: 'power2.in'
      });
    }
  }



  return (
    <nav>



      {/* full navbar trigger */}

      <div className=' flex items-center justify-between w-screen h-25 fixed top-0 left-0 z-100 text-on-surface p-12 '>
        <img src='/images/logo.png' className='w-35 h-9 brightness-0' alt='logo' />
        <div onClick={handleToggleMenu} className='group cursor-pointer flex items-center gap-x-4 isolate'>
          <span className='-mt-0.5 text-primary'>Menu</span>
          <div className='group-hover:rotate-90 duration-300 text-primary'><HamburgerIcon /></div>
        </div>
      </div>


      <div
        ref={fullNavbarRef}
        className='flex items-center justify-between w-[130dvw] h-[150dvh] fixed top-0 left-0 z-40 text-tertiary overflow-hidden bg-primary pointer-events-none '
      />

      {/* 2. Full Navbar Content (Front layer - sibling) */}
      <div
        className={`menu-container fixed top-[50dvh] left-[50dvw] z-50 flex flex-col md:flex-row justify-center items-center w-full max-w-[65rem] px-6 md:px-12 opacity-0 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div className='flex w-full  md:w-1/2 justify-center md:justify-end md:pr-24 mb-10 md:mb-0'>
          <img
            src='/images/house1.jpeg'
            className='w-auto max-h-[30dvh] md:max-h-none md:w-full h-full object-cover object-center rounded-sm shadow-2xl'
            alt='Main project view'
          />
        </div>
        <div className=' flex flex-col items-center md:w-1/2 md:items-start gap-2 md:pl-12'>
          {navMenu.map((menu, i) => (
            <div
              key={i}
              onClick={() => handleNavigation(menu.path)}
              onMouseEnter={() => handleMenuMouseEnter(i)}
              onMouseLeave={() => handleMenuMouseLeave(i)}
              className='overflow-hidden group cursor-pointer flex flex-col'
            >
              <h2 className='navbarMenu translate-y-100 text-tertiary font-clash font-normal text-4xl md:text-5xl uppercase tracking-tighter group-hover:text-secondary transition-colors duration-300'>
                {menu.title}
              </h2>
              <div
                ref={(el) => {
                  if (el) navItemBottomBorderRef.current[i] = el;
                }}
                className='duration-200 w-0 h-0.5 bg-secondary'
              />
            </div>
          ))}

          <div className='my-3' />

          {navSubMenu.map((menu, i) => (
            <div
              key={i}
              className='  overflow-hidden group cursor-pointer flex flex-col'>
              <h2 className='navbarMenu hover:text-secondary translate-y-100 text-tertiary/40 font-clash font-normal text-md uppercase tracking-widest transition-colors duration-300'>{menu}</h2>

            </div>

          ))}

        </div>
      </div>



    </nav>
  )
}

export default Navbar