"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { PasscodeGate } from "@/components/common/PasscodeGate";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { CustomCursor } from "@/components/common/CustomCursor";
import { FloatingNavbar } from "@/components/common/FloatingNavbar";
import { AudioPlayerWidget } from "@/components/common/AudioPlayerWidget";
import { HeroSection } from "@/components/sections/HeroSection";
import { StoryTimelineSection } from "@/components/sections/StoryTimelineSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { LoveLetterSection } from "@/components/sections/LoveLetterSection";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { HeartPlaygroundSection } from "@/components/sections/HeartPlaygroundSection";
import { ProposalSection } from "@/components/sections/ProposalSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { useAudio } from "@/hooks/useAudio";

// Dynamically import Three.js Canvas to optimize SSR load time
const ThreeCanvas = dynamic(
  () => import("@/components/3d/ThreeCanvas").then((mod) => mod.ThreeCanvas),
  { ssr: false }
);

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize smooth scroll
  useLenisScroll();

  // Initialize audio controller
  const audio = useAudio();

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  const handleLoadComplete = () => {
    setIsLoading(false);
    // Auto start music after initial interaction
    audio.togglePlay();
  };

  return (
    <main className="relative min-h-screen bg-[#09090B] text-white overflow-hidden selection:bg-[#FF4D6D] selection:text-white">
      {/* Step 1: Passcode Entrance Screen */}
      {!isUnlocked && <PasscodeGate onUnlock={handleUnlock} />}

      {/* Step 2: Animated Loader */}
      {isUnlocked && isLoading && (
        <LoadingScreen onComplete={handleLoadComplete} />
      )}

      {/* Step 3: Main Romantic Sanctuary Application */}
      {isUnlocked && (
        <>
          {/* Custom Trail & Glow Cursor */}
          <CustomCursor />

          {/* 3D Background Canvas */}
          <ThreeCanvas showHeart={true} />

          {/* Floating Glass Navbar */}
          <FloatingNavbar
            isPlayingMusic={audio.isPlaying}
            onToggleMusic={audio.togglePlay}
          />

          {/* Main Sections */}
          <div className="relative z-10 space-y-12">
            <HeroSection />
            <StoryTimelineSection />
            <GallerySection />
            <LoveLetterSection />
            <ReasonsSection />
            <HeartPlaygroundSection />
            <ProposalSection />
            <FooterSection />
          </div>

          {/* Audio Player Widget */}
          <AudioPlayerWidget
            isPlaying={audio.isPlaying}
            onTogglePlay={audio.togglePlay}
            currentTrack={audio.currentTrack}
            onNext={audio.nextTrack}
            onPrev={audio.prevTrack}
            volume={audio.volume}
            onVolumeChange={audio.setAudioVolume}
            progress={audio.progress}
            duration={audio.duration}
            onSeek={audio.seekProgress}
          />
        </>
      )}
    </main>
  );
}
