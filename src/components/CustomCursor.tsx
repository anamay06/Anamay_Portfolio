"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop touchless screens
    if (typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches) {
      setIsVisible(true);
    }

    const moveCursor = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block"
      animate={{
        x: mousePos.x - (isHovering ? 24 : 10),
        y: mousePos.y - (isHovering ? 24 : 10),
      }}
      transition={{
        type: "spring",
        stiffness: 450,
        damping: 28,
      }}
    >
      <div
        className={`rounded-full border transition-all duration-200 ${
          isHovering
            ? "w-12 h-12 border-cyan-400/80 bg-cyan-400/10 backdrop-blur-xs scale-110"
            : "w-5 h-5 border-cyan-500/60 bg-cyan-500/20"
        }`}
      />
    </motion.div>
  );
};
