"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Flame, CheckCircle2 } from "lucide-react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    // Trigger high impact confetti & fireworks
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const interval: NodeJS.Timeout = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        particleCount,
        spread: 360,
        startVelocity: 30,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ["#FF4D6D", "#FF8FA3", "#FFD6E0", "#FFFFFF", "#FFC107"],
      });
    }, 250);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center bg-[#09090B]/95 backdrop-blur-3xl px-4 text-center overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.8, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="relative max-w-xl w-full glass-panel-glow p-8 sm:p-12 rounded-3xl border-2 border-[#FF4D6D] shadow-[0_0_80px_rgba(255,77,109,0.5)] space-y-6 my-8"
        >
          {/* Top Heart Badge */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] p-1 shadow-2xl shadow-[#FF4D6D]/60"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#09090B]">
              <Heart className="w-12 h-12 text-[#FF4D6D] fill-[#FF4D6D]" />
            </div>
          </motion.div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs font-mono font-bold text-[#FF8FA3] uppercase tracking-widest">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Forever Confirmed
            </div>

            <h2 className="text-4xl sm:text-5xl font-black tracking-tight gradient-text-romantic">
              You Made Me The Happiest Person ❤️
            </h2>

            <p className="text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
              This is the official beginning of our greatest adventure together. I promise to cherish, love, and adore you every single day for the rest of my life.
            </p>
          </div>

          {/* Romantic Declaration Card */}
          <div className="rounded-2xl bg-zinc-950/80 p-6 border border-[#FF4D6D]/30 space-y-3 text-left">
            <div className="flex items-center justify-between text-xs font-mono text-[#FF8FA3]">
              <span>RELATIONSHIP CONTRACT</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <p className="text-xs text-zinc-300 font-serif italic leading-relaxed">
              &quot;I choose you. And I&apos;ll choose you over and over and over. Without pause, without a doubt, in a heartbeat. I&apos;ll keep choosing you.&quot;
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full rounded-2xl bg-gradient-to-r from-[#FF4D6D] via-[#FF8FA3] to-[#FF4D6D] py-4 text-base font-bold text-white shadow-xl shadow-[#FF4D6D]/40 flex items-center justify-center gap-2"
          >
            <Flame className="w-5 h-5 text-amber-200" /> Celebrate Our Love Forever
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
