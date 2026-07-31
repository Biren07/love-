"use client";

import { motion } from "framer-motion";
import { STORY_MILESTONES } from "@/constants/storyData";
import { Sparkles, MessageCircleHeart, Smile, Star, HeartHandshake, Calendar } from "lucide-react";

export function StoryTimelineSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Sparkles":
        return <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF4D6D]" />;
      case "MessageCircleHeart":
        return <MessageCircleHeart className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF8FA3]" />;
      case "Smile":
        return <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD6E0]" />;
      case "Star":
        return <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 fill-amber-300" />;
      default:
        return <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF4D6D]" />;
    }
  };

  return (
    <section id="story" className="relative py-20 sm:py-28 px-4 z-10 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 sm:space-y-4 mb-14 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs uppercase font-bold text-[#FF8FA3]"
        >
          <Calendar className="w-3.5 h-3.5" /> Our Journey
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight gradient-text-romantic"
        >
          Chapters of Our Love
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 max-w-md mx-auto text-xs sm:text-base font-light px-2"
        >
          Every milestone is a priceless memory etched in my heart forever.
        </motion.p>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative">
        {/* Vertical Line: Left-aligned on mobile, centered on desktop */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 sm:w-1 bg-gradient-to-b from-transparent via-[#FF4D6D] to-transparent shadow-[0_0_15px_#FF4D6D]" />

        <div className="space-y-10 sm:space-y-16">
          {STORY_MILESTONES.map((milestone, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 sm:gap-8 pl-12 md:pl-0 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node Circle */}
                <div className="absolute left-6 md:left-1/2 top-4 md:top-auto -translate-x-1/2 z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] p-0.5 shadow-xl shadow-[#FF4D6D]/40 flex-shrink-0">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#09090B]">
                    {getIcon(milestone.iconName)}
                  </div>
                </div>

                {/* Timeline Card */}
                <div className="w-full md:w-1/2">
                  <div className="group relative rounded-2xl sm:rounded-3xl glass-panel-glow p-5 sm:p-7 border border-[#FF4D6D]/20 shadow-xl hover:border-[#FF4D6D]/50 transition-all duration-300">
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#FF8FA3] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#FF4D6D]/15 border border-[#FF4D6D]/30">
                        {milestone.tag}
                      </span>
                      <span className="text-[11px] sm:text-xs text-zinc-400 font-medium">
                        {milestone.date}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-[#FF8FA3] transition-colors">
                      {milestone.title}
                    </h3>
                    <h4 className="text-xs sm:text-sm font-semibold text-zinc-300 mb-2 sm:mb-3 italic">
                      &quot;{milestone.subtitle}&quot;
                    </h4>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Empty spacer on desktop for alternating layout */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
