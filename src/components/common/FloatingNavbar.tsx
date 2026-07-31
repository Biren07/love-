"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Music, Sparkles, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingNavbarProps {
  onToggleMusic: () => void;
  isPlayingMusic: boolean;
}

export function FloatingNavbar({ onToggleMusic, isPlayingMusic }: FloatingNavbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "Our Story", href: "#story" },
    { label: "Gallery", href: "#gallery" },
    { label: "Love Letter", href: "#letter" },
    { label: "Proposal", href: "#proposal" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Section spy
      const sections = navItems.map((item) => item.href.substring(1));
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed top-5 inset-x-0 z-50 flex justify-center px-4 pointer-events-none"
        >
          <nav className="pointer-events-auto flex items-center justify-between gap-4 rounded-full glass-panel px-5 py-2.5 shadow-2xl border border-[#FF4D6D]/20 backdrop-blur-xl max-w-4xl w-full">
            {/* Logo Brand */}
            <a
              href="#hero"
              className="flex items-center gap-2 font-bold tracking-tight text-white group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#FF8FA3] p-0.5 shadow-md shadow-[#FF4D6D]/30 group-hover:scale-110 transition-transform">
                <Heart className="h-4 w-4 text-white fill-white" />
              </div>
              <span className="gradient-text-romantic font-extrabold text-sm md:text-base">
                Forever Us
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1 rounded-full bg-zinc-900/60 p-1 border border-zinc-800/80">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200",
                      isActive ? "text-white font-bold" : "text-zinc-400 hover:text-zinc-200"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activePill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF4D6D]/80 to-[#FF8FA3]/80 shadow-md shadow-[#FF4D6D]/20"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Actions: Music toggle & Mobile Menu */}
            <div className="flex items-center gap-2">
              <button
                onClick={onToggleMusic}
                title="Toggle Music"
                className={cn(
                  "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all border",
                  isPlayingMusic
                    ? "bg-[#FF4D6D]/20 text-[#FF8FA3] border-[#FF4D6D]/40 shadow-lg shadow-[#FF4D6D]/20"
                    : "bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:text-white"
                )}
              >
                <Music className={cn("w-3.5 h-3.5", isPlayingMusic && "animate-spin")} style={{ animationDuration: "4s" }} />
                <span className="hidden sm:inline">{isPlayingMusic ? "Playing ❤️" : "Music"}</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile Dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-16 inset-x-4 pointer-events-auto rounded-3xl glass-panel-glow p-4 border border-[#FF4D6D]/30 shadow-2xl flex flex-col gap-2 md:hidden"
              >
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-zinc-200 hover:bg-[#FF4D6D]/20 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <Sparkles className="w-4 h-4 text-[#FF8FA3]" />
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
