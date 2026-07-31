"use client";

import { motion } from "framer-motion";
import { Heart, ChevronUp, Sparkles } from "lucide-react";

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-16 px-4 z-10 border-t border-zinc-800/80 text-center glass-panel">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Brand message */}
        <div className="flex items-center gap-2 text-sm text-zinc-400 font-medium">
          <span>Crafted with</span>
          <Heart className="w-4 h-4 text-[#FF4D6D] fill-[#FF4D6D] animate-heart-pulse" />
          <span>forever and always.</span>
        </div>

        {/* Center Tag */}
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FF8FA3] px-3 py-1 rounded-full bg-[#FF4D6D]/15 border border-[#FF4D6D]/30">
          <Sparkles className="w-3.5 h-3.5 text-[#FF4D6D]" /> Our Eternity Starts Here
        </div>

        {/* Back to top */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-semibold text-zinc-300 hover:text-white px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 transition-colors"
        >
          <span>Back to Top</span>
          <ChevronUp className="w-4 h-4 text-[#FF4D6D]" />
        </motion.button>
      </div>
    </footer>
  );
}
