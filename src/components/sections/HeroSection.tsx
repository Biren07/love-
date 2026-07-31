"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, ChevronDown, Flame } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 text-center z-10"
    >
      {/* Glow Backdrops */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#FF4D6D]/20 via-[#FF8FA3]/15 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8 py-20">
        {/* Floating Luxury Pill Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full glass-panel-glow px-4 py-1.5 text-xs md:text-sm font-semibold text-[#FF8FA3] border border-[#FF4D6D]/30 shadow-xl"
        >
          <Sparkles className="w-4 h-4 text-[#FF4D6D] animate-spin" style={{ animationDuration: "6s" }} />
          <span>A Cinematic Romantic Experience</span>
        </motion.div>

        {/* Main Headline (Animate every text separately) */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight gradient-text-romantic flex items-center justify-center gap-3"
          >
            <span>Hey</span>
            <motion.span
              animate={{ scale: [1, 1.25, 1], rotate: [0, 8, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="inline-block text-[#FF4D6D]"
            >
              ❤️
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
            className="text-xl sm:text-2xl md:text-3xl font-medium text-zinc-300 max-w-2xl mx-auto leading-relaxed"
          >
            I made something deeply special, just for you.
          </motion.p>
        </div>

        {/* Subtext description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-sm md:text-base text-zinc-400 max-w-lg mx-auto font-light leading-relaxed"
        >
          Welcome to our personal memory sanctuary—a place woven with smiles, midnight conversations, and endless warmth.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="pt-4"
        >
          <a
            href="#story"
            className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FF4D6D] via-[#FF8FA3] to-[#FF4D6D] bg-[length:200%_auto] px-8 py-4 text-base font-bold text-white shadow-2xl shadow-[#FF4D6D]/40 hover:shadow-[#FF4D6D]/70 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform duration-300" />
            <span>Start Our Journey</span>
            <Flame className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-zinc-500 text-xs font-mono tracking-widest uppercase"
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 text-[#FF8FA3]" />
      </motion.div>
    </section>
  );
}
