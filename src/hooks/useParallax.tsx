import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseParallaxOptions {
  speed?: number;
  direction?: "vertical" | "horizontal";
  scrub?: boolean | number;
}

export const useParallax = (options: UseParallaxOptions = {}) => {
  const { speed = 0.5, direction = "vertical", scrub = 1 } = options;
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const movement = 100 * speed;

    const animation =
      direction === "vertical"
        ? { y: movement, ease: "none" }
        : { x: movement, ease: "none" };

    gsap.to(element, {
      ...animation,
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [speed, direction, scrub]);

  return elementRef;
};
