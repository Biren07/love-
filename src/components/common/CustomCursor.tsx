"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function CustomCursor() {
  const { x, y } = useMousePosition();
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Spawn trail particle on move
  useEffect(() => {
    if (Math.random() > 0.4) return;
    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x: x + (Math.random() * 20 - 10),
      y: y + (Math.random() * 20 - 10),
      size: Math.random() * 10 + 6,
    };

    setParticles((prev) => [...prev.slice(-15), newParticle]);
  }, [x, y]);

  // Track hover state over clickable items
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.dataset.cursor === "pointer"
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden hidden md:block">
      {/* Glow aura under cursor */}
      <motion.div
        className="absolute rounded-full bg-[#FF4D6D]/30 blur-2xl"
        animate={{
          x: x - 40,
          y: y - 40,
          scale: isHovered ? 1.6 : isClicking ? 0.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        style={{ width: 80, height: 80 }}
      />

      {/* Main Cursor Ring */}
      <motion.div
        className="absolute flex items-center justify-center rounded-full border border-[#FF4D6D] bg-[#FF4D6D]/10"
        animate={{
          x: x - (isHovered ? 24 : 16),
          y: y - (isHovered ? 24 : 16),
          width: isHovered ? 48 : 32,
          height: isHovered ? 48 : 32,
          borderColor: isHovered ? "#FF8FA3" : "#FF4D6D",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <motion.div
          animate={{ scale: isClicking ? 0.6 : 1 }}
          className="h-2 w-2 rounded-full bg-[#FF4D6D]"
        />
      </motion.div>

      {/* Trail particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.8, scale: 1, y: 0 }}
          animate={{ opacity: 0, scale: 0, y: -20 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            fontSize: p.size,
          }}
          className="text-[#FF4D6D]/70 select-none"
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
