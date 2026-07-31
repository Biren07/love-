"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Touchpad } from "lucide-react";

interface FloatingExplosionHeart {
  id: number;
  x: number;
  y: number;
}

export function HeartPlaygroundSection() {
  const [clickHearts, setClickHearts] = useState<FloatingExplosionHeart[]>([]);
  const [heartCount, setHeartCount] = useState(0);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHearts: FloatingExplosionHeart[] = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: x + (Math.random() * 80 - 40),
      y: y + (Math.random() * 80 - 40),
    }));

    setClickHearts((prev) => [...prev.slice(-30), ...newHearts]);
    setHeartCount((prev) => prev + 1);
  };

  return (
    <section className="relative py-28 px-4 z-10 max-w-4xl mx-auto text-center overflow-hidden">
      {/* Header */}
      <div className="space-y-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs uppercase font-bold text-[#FF8FA3]"
        >
          <Touchpad className="w-3.5 h-3.5" /> Interactive Playground
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text-romantic"
        >
          The Heart Beat
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base font-light"
        >
          Tap or click the glowing heart below to unleash love sparks!
        </motion.p>
      </div>

      {/* Heart Container */}
      <div
        onClick={handleClick}
        className="relative mx-auto flex h-72 w-72 sm:h-80 sm:w-80 cursor-pointer items-center justify-center rounded-full glass-panel-glow border-2 border-[#FF4D6D]/40 p-8 shadow-2xl shadow-[#FF4D6D]/40 select-none group"
      >
        {/* Heart beat background pulse */}
        <div className="absolute inset-0 bg-[#FF4D6D]/20 rounded-full blur-2xl animate-pulse" />

        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <Heart className="w-36 h-36 sm:w-40 sm:h-40 text-[#FF4D6D] fill-[#FF4D6D] drop-shadow-[0_0_35px_rgba(255,77,109,0.9)] group-hover:scale-110 transition-transform" />
          <span className="mt-2 text-xs font-mono font-bold text-[#FF8FA3] tracking-widest uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Tap Me ({heartCount})
          </span>
        </motion.div>

        {/* Floating Explosion Sparks */}
        <AnimatePresence>
          {clickHearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 1, scale: 0.5, x: h.x - 140, y: h.y - 140 }}
              animate={{ opacity: 0, scale: 1.8, y: h.y - 220 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute text-2xl pointer-events-none select-none"
            >
              ❤️
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
