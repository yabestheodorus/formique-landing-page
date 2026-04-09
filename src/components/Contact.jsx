import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Contact = ({ addToRefs, bgRefs, contentRefs }) => {
  const containerRef = useRef(null);
  const heroTitleRef = useRef(null);
  const [formState, setFormState] = useState('idle'); // idle, sending, success

  useGSAP(() => {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
      setFormState('success');
    }, 2000);
  };

  return (
    <div ref={containerRef} className="bg-surface text-on-surface font-satoshi overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-[60dvh] md:h-[70dvh] w-full flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0 opacity-20">
             <img src="/images/contact_hero.png" className="w-full h-full object-cover" alt="Contact Hero" />
          </div>
          <div className="relative z-10 text-center px-6">
            <h1 ref={heroTitleRef} className="split-title font-clash text-tertiary text-[clamp(2.5rem,10vw,8rem)] font-semibold leading-none tracking-tight uppercase">
              Start a<br />Conversation
            </h1>
            <p className="split-title text-secondary font-clash uppercase tracking-[0.4em] mt-8 text-sm md:text-lg font-medium">
              Let's craft your modern sanctuary together
            </p>
          </div>
      </section>

      {/* CONTACT CONTENT SECTION */}
      <section className="reveal-section py-24 md:py-48 px-6 md:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* LEFT: INFO */}
          <div className="space-y-16">
            <div ref={(el) => addToRefs(el, contentRefs)}>
              <h2 className="split-title font-clash text-sm uppercase tracking-[0.4em] text-primary/50 mb-10">Get in Touch</h2>
              <div className="space-y-8">
                <div>
                   <p className="text-on-surface/40 uppercase text-xs tracking-widest mb-2 font-clash">Email</p>
                   <a href="mailto:hello@formique.com" className="text-2xl md:text-4xl font-clash hover:text-secondary transition-colors underline decoration-secondary/30 underline-offset-8">hello@formique.com</a>
                </div>
                <div>
                   <p className="text-on-surface/40 uppercase text-xs tracking-widest mb-2 font-clash">Phone</p>
                   <a href="tel:+622150821234" className="text-2xl md:text-3xl font-clash hover:text-secondary transition-colors">+62 21 5082 1234</a>
                </div>
                <div>
                   <p className="text-on-surface/40 uppercase text-xs tracking-widest mb-2 font-clash">Studio</p>
                   <p className="text-xl md:text-2xl font-light leading-relaxed">Treasury Tower, 52nd Floor<br />SCBD, Jl. Jend. Sudirman Kav. 52-53<br />Jakarta 12190, Indonesia</p>
                </div>
              </div>
            </div>

            <div className="aspect-4/5 w-full overflow-hidden">
               <img ref={(el) => addToRefs(el, bgRefs)} src="/images/contact_hero.png" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Studio Detail" />
            </div>

            <div className="flex gap-12 text-sm font-clash tracking-[0.2em] uppercase text-primary/60">
                <a href="#" className="hover:text-secondary transition-colors">Instagram</a>
                <a href="#" className="hover:text-secondary transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-secondary transition-colors">Pinterest</a>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="bg-surface-container-low p-8 md:p-16 border border-on-surface/5">
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 min-h-[400px]">
                <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="split-title font-clash text-4xl">Message Sent</h3>
                <p className="text-lg text-on-surface/60 max-w-xs">Thank you for reaching out. We will get back to you within 24 hours.</p>
                <button onClick={() => setFormState('idle')} className="font-clash text-secondary uppercase tracking-widest border-b border-secondary pb-1">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-[0.2em] text-on-surface/40 font-clash group-focus-within:text-secondary transition-colors">Your Name</label>
                  <input required type="text" className="w-full bg-transparent border-b border-on-surface/10 py-4 focus:border-secondary transition-colors outline-none text-xl font-light" placeholder="e.g. Julian Wright" />
                </div>
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-[0.2em] text-on-surface/40 font-clash group-focus-within:text-secondary transition-colors">Email Address</label>
                  <input required type="email" className="w-full bg-transparent border-b border-on-surface/10 py-4 focus:border-secondary transition-colors outline-none text-xl font-light" placeholder="hello@company.com" />
                </div>
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-[0.2em] text-on-surface/40 font-clash group-focus-within:text-secondary transition-colors">Project Type</label>
                  <div className="relative">
                    <select className="w-full bg-transparent border-b border-on-surface/10 py-4 focus:border-secondary transition-colors outline-none text-xl font-light appearance-none cursor-pointer">
                       <option>Residential Architecture</option>
                       <option>Interior & Styling</option>
                       <option>Space Planning</option>
                       <option>Other / Shared Vision</option>
                    </select>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface/30">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-[0.2em] text-on-surface/40 font-clash group-focus-within:text-secondary transition-colors">Message</label>
                  <textarea required className="w-full bg-transparent border-b border-on-surface/10 py-4 focus:border-secondary transition-colors outline-none text-xl font-light min-h-[150px] resize-none" placeholder="Tell us about your project..." />
                </div>

                <button disabled={formState === 'sending'} type="submit" className="group relative w-full overflow-hidden bg-primary py-6 text-tertiary font-clash uppercase tracking-[0.4em] text-sm hover:text-white transition-colors duration-500 disabled:opacity-50">
                   <span className="relative z-10">{formState === 'sending' ? 'Sending...' : 'Send Message'}</span>
                   <div className="absolute inset-0 bg-secondary transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer ref={(el) => addToRefs(el, contentRefs)} className="py-24 bg-surface text-on-surface/40 px-6 md:px-24 border-t border-on-surface/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <span className="font-clash text-2xl font-bold tracking-tighter text-on-surface uppercase pr-4 border-r border-on-surface/10">FORMIQUE</span>
            <p className="mt-4 max-w-xs font-light">Minimalist architectural studio creating timeless spaces.</p>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em]">© 2026 Formique Studio / Jakarta</p>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
