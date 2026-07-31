"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LOVE_LETTER_CONTENT } from "@/constants/letterData";
import { Mail, Sparkles, Heart, HeartHandshake } from "lucide-react";

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative py-28 px-4 z-10 max-w-4xl mx-auto text-center">
      {/* Header */}
      <div className="space-y-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs uppercase font-bold text-[#FF8FA3]"
        >
          <Mail className="w-3.5 h-3.5" /> Confidential
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text-romantic"
        >
          A Letter For Your Heart
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base font-light"
        >
          Click the wax heart seal below to break the seal and read my love letter.
        </motion.p>
      </div>

      {/* Interactive Envelope Container */}
      <div className="relative flex justify-center">
        {!isOpen ? (
          /* Sealed Envelope Graphic */
          <motion.div
            initial={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsOpen(true)}
            className="group relative cursor-pointer w-full max-w-lg h-72 rounded-3xl glass-panel-glow border-2 border-[#FF4D6D]/40 p-8 flex flex-col items-center justify-center shadow-2xl shadow-[#FF4D6D]/20 overflow-hidden"
          >
            {/* Envelope flap folds visual lines */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D6D]/10 via-transparent to-[#FF8FA3]/10" />

            {/* Glowing Wax Heart Seal */}
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] shadow-2xl shadow-[#FF4D6D]/60 p-0.5 border-2 border-white/20"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#09090B]">
                <Heart className="w-10 h-10 text-[#FF4D6D] fill-[#FF4D6D]" />
              </div>
            </motion.div>

            <span className="relative z-10 mt-4 text-sm font-bold text-white tracking-widest uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF8FA3]" /> Click to Open Letter
            </span>
          </motion.div>
        ) : (
          /* Opened Parchment Letter Card */
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-3xl glass-panel-glow p-8 sm:p-12 border border-[#FF4D6D]/40 shadow-2xl text-left space-y-6"
            >
              {/* Header Stamp */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FF8FA3] uppercase tracking-wider">
                  <HeartHandshake className="w-4 h-4 text-[#FF4D6D]" /> Sealed with Endless Devotion
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-zinc-400 hover:text-white px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800"
                >
                  Fold Back
                </button>
              </div>

              {/* Letter Salutation */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white gradient-text-romantic font-serif">
                {LOVE_LETTER_CONTENT.salutation}
              </h3>

              {/* Letter Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-zinc-200 font-serif leading-relaxed">
                {LOVE_LETTER_CONTENT.paragraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Letter Signature */}
              <div className="pt-6 border-t border-zinc-800/80 flex flex-col items-end space-y-1">
                <span className="text-sm font-serif italic text-zinc-400">
                  {LOVE_LETTER_CONTENT.closing}
                </span>
                <span className="text-2xl font-bold text-[#FF4D6D]">
                  {LOVE_LETTER_CONTENT.signature}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
