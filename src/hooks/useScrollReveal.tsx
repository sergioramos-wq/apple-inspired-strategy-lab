import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseScrollRevealOptions {
  threshold?: number;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  stagger?: number;
  scrub?: boolean;
  pin?: boolean;
  rootMargin?: string;
}

export const useScrollReveal = <T extends HTMLElement = HTMLDivElement>(options: UseScrollRevealOptions = {}) => {
  const {
    threshold = 0.2,
    delay = 0,
    duration = 1,
    y = 40,
    scale = 1,
    stagger = 0,
    scrub = false,
    pin = false,
  } = options;

  const elementRef = useRef<T>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const children = element.children;

    // Animation configuration
    const animationConfig = {
      opacity: 0,
      y,
      scale: scale !== 1 ? scale : undefined,
      duration,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: `top ${threshold * 100}%`,
        end: scrub ? "bottom top" : undefined,
        toggleActions: scrub ? undefined : "play none none reverse",
        scrub: scrub ? 1 : false,
        pin: pin,
        anticipatePin: pin ? 1 : 0,
      },
    };

    // Animate children with stagger if multiple elements
    if (children.length > 1 && stagger > 0) {
      gsap.from(Array.from(children), {
        ...animationConfig,
        stagger,
        delay,
      });
    } else {
      gsap.from(element, {
        ...animationConfig,
        delay,
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [threshold, delay, duration, y, scale, stagger, scrub, pin]);

  return elementRef;
};
