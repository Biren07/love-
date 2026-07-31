"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 5;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)", scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#09090B] px-4"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A0B16] via-[#09090B] to-[#12050F]" />

          <div className="relative z-10 flex flex-col items-center max-w-sm text-center">
            {/* Heart Pulse */}
            <motion.div
              animate={{ scale: [1, 1.25, 1], rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#FF4D6D]/15 p-4 border border-[#FF4D6D]/40 shadow-2xl shadow-[#FF4D6D]/40"
            >
              <Heart className="h-12 w-12 text-[#FF4D6D] fill-[#FF4D6D] drop-shadow-[0_0_15px_rgba(255,77,109,0.8)]" />
            </motion.div>

            {/* Name Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-3xl font-extrabold tracking-tight gradient-text-romantic mb-2">
                Crafting Our Story...
              </h1>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400 font-medium mb-8">
                Created Exclusively For You ❤️
              </p>
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-full max-w-xs space-y-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/80 p-0.5 border border-zinc-700/50">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF4D6D] via-[#FF8FA3] to-[#FFD6E0]"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>PREPARING MAGIC</span>
                <span className="text-[#FF8FA3] font-bold">{Math.min(progress, 100)}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
