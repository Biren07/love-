"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Flame, ShieldAlert } from "lucide-react";
import { SuccessModal } from "@/components/ui/SuccessModal";

export function ProposalSection() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const teaseLabels = [
    "NO 🙈",
    "Are you sure? 😜",
    "Nice try! 🏃‍♂️",
    "You can't click me!",
    "Try YES instead! ❤️",
    "Oops, missed me!",
    "YES is right there 👉",
  ];

  const handleNoHover = () => {
    // Check screen width for safe dodge boundaries
    const isSmallScreen = typeof window !== "undefined" && window.innerWidth < 640;
    const maxX = isSmallScreen ? 90 : 180;
    const maxY = isSmallScreen ? 100 : 140;

    const randomX = (Math.random() - 0.5) * (maxX * 2);
    const randomY = (Math.random() - 0.5) * (maxY * 2);
    setNoButtonPos({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
  };

  return (
    <section id="proposal" className="relative py-20 sm:py-32 px-4 z-10 max-w-5xl mx-auto text-center">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] bg-gradient-to-tr from-[#FF4D6D]/25 via-[#FF8FA3]/20 to-transparent rounded-full blur-[120px] sm:blur-[160px] pointer-events-none" />

      <div className="relative z-10 space-y-6 sm:space-y-8 glass-panel-glow p-6 sm:p-16 rounded-3xl border-2 border-[#FF4D6D]/40 shadow-2xl shadow-[#FF4D6D]/30 max-w-3xl mx-auto">
        {/* Crown Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-mono font-bold text-[#FF8FA3] uppercase tracking-widest"
        >
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF4D6D] animate-spin" style={{ animationDuration: "5s" }} />
          The Final Question
        </motion.div>

        {/* Headline */}
        <div className="space-y-3 sm:space-y-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-6xl md:text-7xl font-black tracking-tight gradient-text-romantic leading-tight"
          >
            Will You Be My Girlfriend?
          </motion.h2>

          <p className="text-zinc-300 max-w-md mx-auto text-sm sm:text-lg font-light leading-relaxed px-2">
            My heart belongs to you today, tomorrow, and for all the tomorrows after that.
          </p>
        </div>

        {/* Interactive Buttons Container */}
        <div className="relative pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 min-h-[160px] sm:min-h-[140px]">
          {/* YES Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSuccessOpen(true)}
            className="relative z-20 w-full sm:w-auto group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#FF4D6D] via-[#FF8FA3] to-[#FF4D6D] bg-[length:200%_auto] px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-black text-white shadow-2xl shadow-[#FF4D6D]/60 hover:shadow-[#FF4D6D]/90 transition-all duration-300 border border-white/30"
          >
            <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-white group-hover:scale-125 transition-transform" />
            <span>YES ❤️</span>
            <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-amber-200 group-hover:rotate-12 transition-transform" />
          </motion.button>

          {/* Dodging NO Button */}
          <motion.button
            animate={{ x: noButtonPos.x, y: noButtonPos.y }}
            transition={{ type: "spring", stiffness: 350, damping: 20 }}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            onClick={handleNoHover}
            className="relative z-10 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900/90 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-zinc-400 border border-zinc-700/80 shadow-lg hover:text-white transition-colors"
          >
            <ShieldAlert className="w-4 h-4 text-zinc-500" />
            <span>{teaseLabels[noCount % teaseLabels.length]}</span>
          </motion.button>
        </div>

        {noCount > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[11px] sm:text-xs text-[#FF8FA3] font-mono pt-2"
          >
            Dodged {noCount} times! Give up and click YES! 😉
          </motion.p>
        )}
      </div>

      {/* Success Modal */}
      <SuccessModal isOpen={isSuccessOpen} onClose={() => setIsSuccessOpen(false)} />
    </section>
  );
}
