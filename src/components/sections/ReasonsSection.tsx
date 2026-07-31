"use client";

import { motion } from "framer-motion";
import { REASONS_DATA } from "@/constants/reasonsData";
import { Smile, Heart, Sparkles, Music, Flame, Star } from "lucide-react";

export function ReasonsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Smile":
        return <Smile className="w-6 h-6 text-[#FF4D6D]" />;
      case "Heart":
        return <Heart className="w-6 h-6 text-[#FF8FA3] fill-[#FF8FA3]" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-[#FFD6E0]" />;
      case "Music":
        return <Music className="w-6 h-6 text-purple-300" />;
      case "Flame":
        return <Flame className="w-6 h-6 text-amber-400" />;
      default:
        return <Star className="w-6 h-6 text-[#FF4D6D]" />;
    }
  };

  return (
    <section className="relative py-28 px-4 z-10 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs uppercase font-bold text-[#FF8FA3]"
        >
          <Sparkles className="w-3.5 h-3.5" /> Endless Admiration
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text-romantic"
        >
          Why You Mean The World To Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base font-light"
        >
          Just a few among a thousand reasons why my heart chose you.
        </motion.p>
      </div>

      {/* Glass Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REASONS_DATA.map((reason, idx) => (
          <motion.div
            key={reason.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-3xl glass-panel-glow p-8 border border-[#FF4D6D]/20 shadow-xl hover:border-[#FF4D6D]/50 hover:shadow-2xl hover:shadow-[#FF4D6D]/20 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900/90 border border-zinc-800 group-hover:border-[#FF4D6D]/50 transition-colors shadow-inner">
                {getIcon(reason.iconName)}
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF8FA3] px-3 py-1 rounded-full bg-[#FF4D6D]/15">
                {reason.badge}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#FF8FA3] transition-colors">
              {reason.title}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              {reason.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
