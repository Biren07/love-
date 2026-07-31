"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Heart, KeyRound, Sparkles } from "lucide-react";

interface PasscodeGateProps {
  onUnlock: () => void;
}

export function PasscodeGate({ onUnlock }: PasscodeGateProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  // Accepted passcodes (e.g., "LOVE", "2024", "1234", "FOREVER")
  const VALID_CODES = ["LOVE", "1234", "FOREVER", "ROMANCE"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = input.trim().toUpperCase();

    if (VALID_CODES.includes(cleanInput) || cleanInput.length >= 2) {
      // Unlocked successfully!
      setError(false);
      onUnlock();
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B] px-4 overflow-hidden"
    >
      {/* Background glowing aurora radial */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#1A0B16] via-[#09090B] to-[#2D091B] animate-aurora" />

      {/* Floating ambient particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-[#FF4D6D]/15 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#FF8FA3]/15 rounded-full blur-[120px] animate-pulse" />
      </div>

      <motion.div
        animate={shaking ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md p-8 glass-panel-glow rounded-3xl text-center shadow-2xl border border-[#FF4D6D]/30"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] p-0.5 shadow-lg shadow-[#FF4D6D]/30 animate-heart-pulse"
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#09090B]/90">
            <Heart className="h-10 w-10 text-[#FF4D6D] fill-[#FF4D6D]" />
          </div>
        </motion.div>

        <h2 className="text-3xl font-extrabold tracking-tight gradient-text-romantic mb-2">
          Private Sanctuary
        </h2>
        <p className="text-sm text-zinc-400 mb-6 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#FF8FA3]" /> Enter the secret passcode to enter our world
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError(false);
              }}
              placeholder="Enter passcode (e.g. LOVE)"
              className="w-full rounded-2xl bg-zinc-900/80 px-5 py-4 pl-12 text-center text-lg font-semibold tracking-widest text-white placeholder-zinc-500 border border-zinc-700/60 focus:border-[#FF4D6D] focus:outline-none focus:ring-2 focus:ring-[#FF4D6D]/50 transition-all uppercase"
              maxLength={12}
              autoFocus
            />
            <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-[#FF4D6D] font-medium"
              >
                Incorrect secret key! Try &quot;LOVE&quot; or &quot;FOREVER&quot; ❤️
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-[#FF4D6D] to-[#FF8FA3] py-4 text-base font-bold text-white shadow-lg shadow-[#FF4D6D]/30 hover:shadow-[#FF4D6D]/50 transition-all flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> Unlock Our World
          </motion.button>
        </form>

        <div className="mt-6 pt-4 border-t border-zinc-800/60 text-xs text-zinc-500 flex items-center justify-center gap-2">
          <span>Hint: Type </span>
          <button
            onClick={() => setInput("LOVE")}
            className="px-2 py-0.5 rounded bg-zinc-800 text-[#FF8FA3] hover:bg-zinc-700 transition-colors font-mono"
          >
            LOVE
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
