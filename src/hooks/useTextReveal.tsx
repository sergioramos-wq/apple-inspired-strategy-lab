import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseTextRevealOptions {
  threshold?: number;
  stagger?: number;
  duration?: number;
  splitBy?: "chars" | "words" | "lines";
}

export const useTextReveal = (options: UseTextRevealOptions = {}) => {
  const { threshold = 0.8, stagger = 0.03, duration = 0.8, splitBy = "chars" } = options;
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const text = element.textContent || "";
    
    // Split text based on option
    let splitText: string[];
    if (splitBy === "words") {
      splitText = text.split(" ");
    } else if (splitBy === "lines") {
      splitText = text.split("\n");
    } else {
      splitText = text.split("");
    }

    // Clear and rebuild with spans
    element.innerHTML = "";
    element.setAttribute("aria-label", text);
    
    splitText.forEach((char, index) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.display = "inline-block";
      span.style.opacity = "0";
      span.setAttribute("aria-hidden", "true");
      element.appendChild(span);
    });

    const spans = element.querySelectorAll("span");

    gsap.to(spans, {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: `top ${threshold * 100}%`,
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
      element.textContent = text; // Restore original text
    };
  }, [threshold, stagger, duration, splitBy]);

  return elementRef;
};
