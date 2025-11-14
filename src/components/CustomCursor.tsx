import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth cursor movement with spring physics
  const cursorX = useSpring(0, {
    damping: 30,
    stiffness: 200,
    mass: 0.5,
  });
  const cursorY = useSpring(0, {
    damping: 30,
    stiffness: 200,
    mass: 0.5,
  });

  useEffect(() => {
    // Check if device supports hover (not touch device)
    const hasHover = window.matchMedia("(hover: hover)").matches;
    if (!hasHover) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isMagnetic =
        target.closest("button") ||
        target.closest("a") ||
        target.closest('[data-magnetic="true"]');

      if (isMagnetic) {
        const rect = (isMagnetic as HTMLElement).getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );

        // Magnetic effect: pull cursor towards center
        const maxDistance = 80;
        if (distance < maxDistance) {
          const pullStrength = 0.3;
          const deltaX = (centerX - e.clientX) * pullStrength;
          const deltaY = (centerY - e.clientY) * pullStrength;
          cursorX.set(e.clientX + deltaX);
          cursorY.set(e.clientY + deltaY);
        } else {
          cursorX.set(e.clientX);
          cursorY.set(e.clientY);
        }
      } else {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("button") ||
        target.closest("a") ||
        target.closest('[data-magnetic="true"]')
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("button") ||
        target.closest("a") ||
        target.closest('[data-magnetic="true"]')
      ) {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter, true);
    document.addEventListener("mouseleave", handleMouseLeave, true);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter, true);
      document.removeEventListener("mouseleave", handleMouseLeave, true);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
            opacity: isHovering ? 0.6 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
            mass: 0.5,
          }}
          className="w-3 h-3 rounded-full bg-iluma-white"
        />
      </motion.div>

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.7 : isHovering ? 2 : 1,
            opacity: isClicking ? 0.4 : isHovering ? 0.3 : 0.5,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
            mass: 0.8,
          }}
          className="w-10 h-10 rounded-full border border-iluma-white"
        />
      </motion.div>
    </>
  );
};
