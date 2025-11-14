import { useEffect, useRef, useState } from "react";

interface UseAnimatedCounterProps {
  end: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  enabled?: boolean;
}

export const useAnimatedCounter = ({
  end,
  duration = 2000,
  decimals = 0,
  suffix = "",
  enabled = true,
}: UseAnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const startTime = Date.now();
          const startValue = 0;
          const endValue = end;

          const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function: easeOutExpo
            const easeProgress =
              progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const currentValue = startValue + (endValue - startValue) * easeProgress;
            setCount(currentValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          animate();
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, enabled, hasAnimated]);

  const displayValue = decimals > 0 
    ? count.toFixed(decimals) 
    : Math.floor(count).toString();

  return {
    ref: elementRef,
    value: `${displayValue}${suffix}`,
    rawValue: count,
  };
};
