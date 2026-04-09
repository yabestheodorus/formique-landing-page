import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TransitionLayer = ({ children, onFinish, direction }) => {
  const ref = useRef();

  useGSAP(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onFinish });

      // Start offscreen (always bottom), scaled down to 80%
      gsap.set(ref.current, {
        y: "100%",
        scale: 0.8,
        borderRadius: "32px" // Gives a card-like feel while it's scaled down
      });

      // 1. Slide to the center
      tl.to(ref.current, {
        y: 0,
        duration: 0.9,
        ease: "power3.inOut"
      }, 0)
      // 2. Expand to 100% cleanly right at the very end of the slide
      .to(ref.current, {
        scale: 1,
        borderRadius: "0px",
        duration: 0.4,
        ease: "power2.out"
      }, 0.75);  

    }, ref);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div className="fixed inset-0 z-999 bg-black overflow-hidden" ref={ref}>
      {children}
    </div>
  );
};

export default TransitionLayer