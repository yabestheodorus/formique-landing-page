import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);

const About = ({ addToRefs, bgRefs, contentRefs }) => {
  const containerRef = useRef(null);
  const heroTitleRef = useRef(null);

  useGSAP(() => {
    if (!heroTitleRef.current) return;

    // Title SplitText Animations
    const splitTitles = gsap.utils.toArray('.split-title');
    splitTitles.forEach((title) => {
      const split = new SplitText(title, { type: 'lines' });
      gsap.from(split.lines, {
        y: 60,
        opacity: 0,
        rotationX: -40,
        transformOrigin: "50% 50% -50",
        stagger: 0.2,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-surface text-on-surface font-satoshi overflow-hidden">
      {/* HERO SECTION */}
      <section className="about-hero relative h-[80dvh] md:h-screen w-full flex items-center justify-center overflow-hidden">
        <img
          ref={(el) => addToRefs(el, bgRefs)}
          src="/images/about_hero.png"
          className="about-hero-bg absolute top-0 left-0 w-full h-[120%] object-cover opacity-80"
          alt="Modern Architecture"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div ref={(el) => addToRefs(el, contentRefs)} className="relative z-10 text-center px-6">
          <h1 ref={heroTitleRef} className="split-title font-clash text-white text-[clamp(2.5rem,12vw,10rem)] font-semibold leading-[0.85] tracking-tight">
            About<br />Formique
          </h1>
          <p className="split-title text-secondary font-clash uppercase tracking-[0.4em] mt-8 text-sm md:text-lg font-medium">
            Designing Modern Living with Clarity and Purpose
          </p>
        </div>
      </section>

      {/* VISION SECTION */}
      <section ref={(el) => addToRefs(el, contentRefs)} className="reveal-section py-24 md:py-48 px-6 md:px-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        <div className="flex-1 text-primary">
          <h2 className="split-title font-clash text-sm uppercase tracking-[0.4em] text-primary/50 mb-6">Our Vision</h2>
          <h3 className="split-title font-clash text-4xl md:text-6xl font-medium mb-8 leading-tight">We create spaces that feel effortless, calm, and intentional.</h3>
          <div className="h-[2px] w-24 bg-secondary my-12"></div>
          <p className="text-lg md:text-2xl leading-relaxed text-on-surface/80 font-light">
            Formique was built on the idea that simplicity leads to better living. By removing the unnecessary and focusing on what truly matters, we design homes that are timeless, functional, and aligned with each client’s lifestyle.
          </p>
        </div>
        <div className="flex-1 w-full aspect-4/5 overflow-hidden">
          <img src="/images/about_vision.png" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out" alt="Architectural Detail" />
        </div>
      </section>

      {/* WHAT WE DO SECTION */}
      <section ref={(el) => addToRefs(el, contentRefs)} className="reveal-section py-32 md:py-48 bg-primary text-tertiary px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
            <h2 className="split-title font-clash text-5xl md:text-8xl font-semibold leading-none">What We Do</h2>
            <p className="text-lg md:text-xl max-w-md text-tertiary/60 font-light italic">
              A complete design approach, covering both architecture and interior from concept to execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 md:gap-y-24">
            {[
              { title: "Residential Architecture", desc: "Crafting structural expressions that define modern living." },
              { title: "Interior & Styling", desc: "Curating textures and furniture that breathe life into spaces." },
              { title: "Space Planning", desc: "Optimized layouts designed for flow, efficiency, and comfort." },
              { title: "Design Consultation", desc: "Expert guidance from initial vision to build-ready documentation." }
            ].map((service, i) => (
              <div key={i} className="group border-b border-tertiary/10 pb-12 hover:border-secondary transition-colors duration-500">
                <span className="font-clash text-secondary text-sm mb-6 block font-bold tracking-widest">0{i + 1}</span>
                <h4 className="split-title text-3xl md:text-4xl font-clash mb-6 group-hover:translate-x-4 transition-transform duration-500">{service.title}</h4>
                <p className="text-lg text-tertiary/70 font-light">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section ref={(el) => addToRefs(el, contentRefs)} className="reveal-section py-32 md:py-56 px-6 md:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="split-title font-clash text-sm uppercase tracking-[0.5em] text-on-surface/40 mb-10">Our Design Philosophy</h2>
          <h3 className="split-title font-clash text-5xl md:text-9xl font-semibold mb-16 tracking-tight leading-[0.85]">Minimalism<br /><span className="text-secondary italic">with</span> Meaning</h3>
          <p className="text-xl md:text-3xl text-on-surface/80 mb-24 leading-tight font-light">
            At Formique, minimalism is not about emptiness—it’s about <span className="text-primary font-medium">precision</span>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24 text-left">
            {[
              { tag: "01 / FORM", title: "Clean, modern forms", desc: "Focusing on geometry that communicates strength and clarity." },
              { tag: "02 / SPACE", title: "Efficient planning", desc: "Every square inch is designed to support how you actually live." },
              { tag: "03 / LIGHT", title: "Core elements", desc: "Utilizing natural light and airflow as fundamental building blocks." },
              { tag: "04 / MATERIAL", title: "Honest materiality", desc: "Chosen for both timeless aesthetics and enduring durability." }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-surface-container-low border border-transparent hover:border-secondary/20 transition-all duration-500">
                <span className="font-clash text-xs tracking-widest text-on-surface/40 mb-4 block">{item.tag}</span>
                <h5 className="font-clash text-2xl mb-4">{item.title}</h5>
                <p className="text-on-surface/60 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE LIVE SECTION */}
      <section ref={(el) => addToRefs(el, contentRefs)} className="reveal-section py-24 md:py-48 px-6 md:px-24 bg-white/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 aspect-video md:aspect-4/3 overflow-hidden">
            <img src="/images/living2.jpeg" className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-1000" />
          </div>
          <div className="lg:col-span-5 lg:pl-12">
            <h2 className="split-title font-clash text-4xl md:text-6xl font-medium mb-8 leading-none text-primary">Designed for How You Live</h2>
            <p className="text-lg md:text-xl text-on-surface/70 leading-relaxed mb-10 font-light">
              We design for individuals and families who appreciate simplicity, quality, and long-term value. Our work is tailored to fit real lifestyles—whether it’s a growing family home or a modern personal retreat.
            </p>
            <div className="p-8 bg-secondary/10 border-l-4 border-secondary">
              <p className="text-2xl md:text-3xl font-clash italic text-primary leading-tight">
                Every space is created to feel natural, functional, and uniquely yours.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* APPROACH SECTION */}
      <section ref={(el) => addToRefs(el, contentRefs)} className="reveal-section py-32 md:py-48 px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24">
            <h2 className="split-title font-clash text-sm uppercase tracking-[0.4em] text-on-surface/40 mb-6">Our Approach</h2>
            <h3 className="split-title font-clash text-5xl md:text-8xl font-semibold leading-none">Collaborative<br />& Structured</h3>
          </div>

          <div className="space-y-0">
            {[
              { step: "01", title: "Understanding", desc: "Deep diving into your needs, habits, and overarching vision." },
              { step: "02", title: "Translating", desc: "Converting abstract ideas into tangible, clear design concepts." },
              { step: "03", title: "Refining", desc: "Perfecting every detail to balance pure function with visual harmony." },
              { step: "04", title: "Delivering", desc: "Providing a cohesive, build-ready design ready for execution." }
            ].map((item, i) => (
              <div key={i} className="group flex flex-col md:flex-row md:items-center gap-8 md:gap-16 py-12 border-t border-on-surface/10 hover:bg-surface-container-low px-4 transition-all duration-500">
                <span className="font-clash text-on-surface/20 text-4xl md:text-6xl font-light group-hover:text-secondary transition-colors">{item.step}</span>
                <div className="flex-1">
                  <h3 className="split-title font-clash text-2xl md:text-4xl font-medium mb-4">{item.title}</h3>
                  <p className="text-lg md:text-xl text-on-surface/50 font-light">{item.desc}</p>
                </div>
                <div className="hidden md:flex w-12 h-12 rounded-full border border-on-surface/10 items-center justify-center group-hover:border-secondary group-hover:rotate-45 transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY FORMIQUE SECTION (CTA) */}
      <section ref={(el) => addToRefs(el, contentRefs)} className="reveal-section py-32 md:py-64 bg-primary text-surface overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-clash text-[20vw] font-bold text-white/5 whitespace-nowrap pointer-events-none select-none">
          TIMELESS DESIGN
        </div>

        <div className="max-w-4xl mx-auto relative z-10 px-6 text-center">
          <h2 className="split-title font-clash text-sm uppercase tracking-[1em] text-secondary mb-12">Why Formique</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left mb-24">
            <div className="space-y-6">
              <h4 className="font-clash text-2xl text-secondary uppercase font-medium">Intentionality</h4>
              <p className="text-lg md:text-xl text-tertiary/70 font-light leading-relaxed">We don't just fill space. Every form, material, and light source is chosen with a specific purpose in mind.</p>
            </div>
            <div className="space-y-6">
              <h4 className="font-clash text-2xl text-secondary uppercase font-medium">Longevity</h4>
              <p className="text-lg md:text-xl text-tertiary/70 font-light leading-relaxed">We bypass trends in favor of architectural expressions that will remain relevant for decades.</p>
            </div>
          </div>

          <h3 className="split-title font-clash text-4xl md:text-7xl font-semibold mb-16 tracking-tight leading-none">
            Designed to last.<br /><span className="italic">Built to live.</span>
          </h3>

          <button className="group relative overflow-hidden px-12 py-6 bg-secondary text-primary font-bold uppercase tracking-[0.3em] text-sm hover:text-white transition-colors duration-500">
            <span className="relative z-10">Get in touch</span>
            <div className="absolute inset-0 bg-on-surface transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </button>
        </div>
      </section>

      <footer ref={(el) => addToRefs(el, contentRefs)} className="py-24 bg-surface text-on-surface/40 px-6 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <span className="font-clash text-2xl font-bold tracking-tighter text-on-surface uppercase pr-4 border-r border-on-surface/10">FORMIQUE</span>
            <p className="mt-4 max-w-xs font-light">Architecture & Interior Design studio based in Jakarta.</p>
          </div>
          <div className="flex gap-12 text-xs font-clash tracking-widest uppercase">
            <a href="#" className="hover:text-secondary transition-colors">Instagram</a>
            <a href="#" className="hover:text-secondary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-secondary transition-colors">Pinterest</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-on-surface/5 flex flex-col md:flex-row justify-between text-[10px] uppercase tracking-[0.2em]">
          <span>© 2026 Formique Studio / Jakarta</span>
          <span className="mt-4 md:mt-0">Privacy Policy / Terms of Service</span>
        </div>
      </footer>
    </div>
  );
};

export default About;
