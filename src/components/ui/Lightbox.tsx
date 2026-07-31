"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { GalleryItem } from "@/types";

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ items, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null) return null;
  const currentItem = items[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex items-center justify-center bg-[#09090B]/90 backdrop-blur-2xl px-4"
        onClick={onClose}
      >
        <div
          className="relative max-w-4xl w-full glass-panel-glow rounded-3xl p-6 border border-[#FF4D6D]/30 shadow-2xl overflow-hidden flex flex-col md:flex-row items-center gap-6"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/80 border border-zinc-700 text-zinc-300 hover:text-white hover:border-[#FF4D6D] transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation controls */}
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:border-[#FF4D6D] transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:border-[#FF4D6D] transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div className="relative w-full md:w-2/3 h-72 sm:h-96 rounded-2xl overflow-hidden bg-zinc-950 flex items-center justify-center">
            {/* eslint-disable-next-next-line @next/next/no-img-element */}
            <img
              src={currentItem.src}
              alt={currentItem.title}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* Details & Caption */}
          <div className="w-full md:w-1/3 space-y-4 text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FF8FA3] px-3 py-1 rounded-full bg-[#FF4D6D]/15 border border-[#FF4D6D]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4D6D]" /> {currentItem.category}
            </span>

            <h3 className="text-3xl font-extrabold text-white gradient-text-romantic">
              {currentItem.title}
            </h3>

            <p className="text-sm text-zinc-300 font-light leading-relaxed">
              {currentItem.caption}
            </p>

            <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-500 font-mono">
              Use ← → arrows to navigate • ESC to exit
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
