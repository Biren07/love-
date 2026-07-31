"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GALLERY_ITEMS } from "@/constants/galleryData";
import { Lightbox } from "@/components/ui/Lightbox";
import { Image as ImageIcon, Sparkles, ZoomIn } from "lucide-react";

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  return (
    <section id="gallery" className="relative py-28 px-4 z-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs uppercase font-bold text-[#FF8FA3]"
        >
          <ImageIcon className="w-3.5 h-3.5" /> Visual Treasury
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text-romantic"
        >
          Moments Frozen in Time
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base font-light"
        >
          Click any photograph to view in high definition lightbox mode.
        </motion.p>
      </div>

      {/* Grid Masonry Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            onClick={() => setLightboxIndex(idx)}
            className="group relative cursor-pointer overflow-hidden rounded-3xl glass-panel border border-[#FF4D6D]/20 shadow-xl hover:border-[#FF4D6D]/60 hover:shadow-2xl hover:shadow-[#FF4D6D]/20 transition-all duration-500"
          >
            <div className="relative h-72 w-full overflow-hidden bg-zinc-900">
              {/* eslint-disable-next-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/80 text-[#FF8FA3] opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                <ZoomIn className="w-5 h-5" />
              </div>

              {/* Caption Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-6 space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#FF8FA3]">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-[#FF8FA3] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-300 line-clamp-2 font-light">
                  {item.caption}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={GALLERY_ITEMS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
