"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "view" | "explore" | "open" | "button">("default");
  const [isVisible, setIsVisible] = useState(false);
  
  // Motion values for coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  // Spring configurations for outer cursor easing
  const springConfig = { damping: 35, stiffness: 350, mass: 0.5 };
  const outerX = useSpring(mouseX, springConfig);
  const outerY = useSpring(mouseY, springConfig);
  
  // Keep track of velocity/speed to stretch and rotate
  const lastMouseX = useRef(0);
  const lastMouseY = useRef(0);
  const lastTime = useRef(Date.now());
  const [rotation, setRotation] = useState(0);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);

  useEffect(() => {
    // Add custom-cursor-active class to body
    document.body.classList.add("custom-cursor-active");

    const moveMouse = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      const now = Date.now();
      const dt = now - lastTime.current;
      
      if (dt > 10) {
        const dx = e.clientX - lastMouseX.current;
        const dy = e.clientY - lastMouseY.current;
        
        // Calculate velocity (pixels per ms)
        const speed = Math.sqrt(dx * dx + dy * dy) / dt;
        
        // Calculate angle of movement
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        setRotation(angle);
        
        // Stretch based on speed
        const stretch = Math.min(speed * 0.15, 0.4);
        setScaleX(1 + stretch);
        setScaleY(1 - stretch);
        
        lastMouseX.current = e.clientX;
        lastMouseY.current = e.clientY;
        lastTime.current = now;
      }
      
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveMouse);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const updateHoverables = () => {
      // Elements requesting custom cursor labels
      const elements = document.querySelectorAll("[data-cursor]");
      elements.forEach((el) => {
        const type = el.getAttribute("data-cursor") as any;
        
        const enterHandler = () => setCursorType(type || "button");
        const leaveHandler = () => setCursorType("default");
        
        el.addEventListener("mouseenter", enterHandler);
        el.addEventListener("mouseleave", leaveHandler);
      });
      
      // General clickable elements
      const buttons = document.querySelectorAll("button, a, select, input, [role='button'], .hover-magnetic");
      buttons.forEach((btn) => {
        const enterHandler = () => setCursorType("button");
        const leaveHandler = () => setCursorType("default");
        
        btn.addEventListener("mouseenter", enterHandler);
        btn.addEventListener("mouseleave", leaveHandler);
      });
    };

    updateHoverables();
    
    // Set up an observer to catch dynamically rendered buttons/elements
    const observer = new MutationObserver(updateHoverables);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
      document.body.classList.remove("custom-cursor-active");
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  const isLabelType = cursorType === "view" || cursorType === "explore" || cursorType === "open";

  return (
    <>
      {/* Inner instant dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-[#B68D5A] rounded-full pointer-events-none z-[99999] mix-blend-difference hidden lg:block -translate-x-1/2 -translate-y-1/2"
        style={{ x: mouseX, y: mouseY }}
      />
      
      {/* Outer easing ring */}
      <motion.div
        className="fixed top-0 left-0 border border-[#B68D5A] rounded-full pointer-events-none z-[99998] mix-blend-difference flex items-center justify-center text-[10px] tracking-[0.2em] font-sans font-bold hidden lg:flex -translate-x-1/2 -translate-y-1/2"
        style={{
          x: outerX,
          y: outerY,
          width: cursorType === "default" ? 36 : cursorType === "button" ? 56 : 76,
          height: cursorType === "default" ? 36 : cursorType === "button" ? 56 : 76,
          backgroundColor: isLabelType ? "rgba(182, 141, 90, 0.9)" : "rgba(182, 141, 90, 0)",
          color: isLabelType ? "#F8F6F3" : "#B68D5A",
          rotate: rotation,
          scaleX: scaleX,
          scaleY: scaleY,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 280,
          mass: 0.5
        }}
      >
        {isLabelType && (
          <span 
            className="uppercase select-none text-[#F8F6F3]"
            style={{ transform: `rotate(${-rotation}deg)` }}
          >
            {cursorType}
          </span>
        )}
      </motion.div>
    </>
  );
}
