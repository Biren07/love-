"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music, Disc } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { Track } from "@/types";

interface AudioPlayerWidgetProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTrack: Track;
  onNext: () => void;
  onPrev: () => void;
  volume: number;
  onVolumeChange: (val: number) => void;
  progress: number;
  duration: number;
  onSeek: (val: number) => void;
}

export function AudioPlayerWidget({
  isPlaying,
  onTogglePlay,
  currentTrack,
  onNext,
  onPrev,
  volume,
  onVolumeChange,
  progress,
  duration,
  onSeek,
}: AudioPlayerWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 flex justify-end">
      {/* Minimized Pill */}
      {!isExpanded ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsExpanded(true)}
          className="flex items-center gap-3 rounded-full glass-panel-glow px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-2xl border border-[#FF4D6D]/40 text-xs font-semibold text-white max-w-full"
        >
          <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#FF4D6D] text-white flex-shrink-0">
            <Disc className={`w-4 h-4 ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: "3s" }} />
          </div>
          <div className="flex flex-col text-left max-w-[140px] sm:max-w-[160px] truncate">
            <span className="text-white font-bold truncate text-[11px] sm:text-xs">{currentTrack.title}</span>
            <span className="text-[10px] text-zinc-400 truncate">{currentTrack.artist}</span>
          </div>

          {/* Equalizer animation */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3 ml-1 flex-shrink-0">
              <span className="w-0.5 h-full bg-[#FF4D6D] animate-pulse" />
              <span className="w-0.5 h-2 bg-[#FF8FA3] animate-pulse delay-75" />
              <span className="w-0.5 h-3 bg-[#FFD6E0] animate-pulse delay-150" />
            </div>
          )}
        </motion.button>
      ) : (
        /* Expanded Player Card */
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full sm:w-80 rounded-3xl glass-panel-glow p-4 sm:p-5 border border-[#FF4D6D]/30 shadow-2xl space-y-3.5 max-w-[calc(100vw-32px)]"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF8FA3]">
              <Music className="w-4 h-4" /> Romantic Soundtrack
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-xs text-zinc-400 hover:text-white px-2 py-1 rounded-full bg-zinc-800/80"
            >
              Minimize
            </button>
          </div>

          {/* Album Vinyl Graphics */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] p-0.5 flex-shrink-0 shadow-lg shadow-[#FF4D6D]/30">
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#09090B] text-[#FF4D6D]">
                <Disc className={`w-7 h-7 sm:w-8 sm:h-8 ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: "6s" }} />
              </div>
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs sm:text-sm font-bold text-white truncate">{currentTrack.title}</h4>
              <p className="text-[10px] sm:text-xs text-zinc-400 truncate">{currentTrack.artist}</p>
            </div>
          </div>

          {/* Progress Slider */}
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={progress}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FF4D6D]"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-400">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls & Volume */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1">
              <button
                onClick={() => onVolumeChange(volume === 0 ? 0.6 : 0)}
                className="p-1.5 text-zinc-400 hover:text-white"
              >
                {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                className="w-14 sm:w-16 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FF4D6D]"
              />
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={onPrev} className="text-zinc-300 hover:text-white p-1">
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={onTogglePlay}
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] text-white shadow-md shadow-[#FF4D6D]/40 hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
              </button>
              <button onClick={onNext} className="text-zinc-300 hover:text-white p-1">
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
