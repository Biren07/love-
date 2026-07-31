"use client";

import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import { PLAYLIST } from "@/lib/audioData";

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const soundRef = useRef<Howl | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  // Initialize sound for track
  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.unload();
    }

    const sound = new Howl({
      src: [currentTrack.src],
      html5: true,
      volume: volume,
      onplay: () => {
        setIsPlaying(true);
      },
      onpause: () => {
        setIsPlaying(false);
      },
      onstop: () => {
        setIsPlaying(false);
        setProgress(0);
      },
      onend: () => {
        // Auto play next track
        nextTrack();
      },
      onload: () => {
        setDuration(sound.duration());
      },
    });

    soundRef.current = sound;

    return () => {
      sound.unload();
    };
  }, [currentTrackIndex]);

  // Update progress bar periodically
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && soundRef.current) {
      interval = setInterval(() => {
        const seek = soundRef.current?.seek() || 0;
        if (typeof seek === "number") {
          setProgress(seek);
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    if (!soundRef.current) return;

    if (isPlaying) {
      soundRef.current.pause();
    } else {
      soundRef.current.play();
    }
  };

  const setAudioVolume = (val: number) => {
    setVolume(val);
    if (soundRef.current) {
      soundRef.current.volume(val);
    }
  };

  const seekProgress = (val: number) => {
    if (soundRef.current) {
      soundRef.current.seek(val);
      setProgress(val);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
  };

  return {
    isPlaying,
    currentTrack,
    currentTrackIndex,
    volume,
    progress,
    duration,
    togglePlay,
    setAudioVolume,
    seekProgress,
    nextTrack,
    prevTrack,
    playlist: PLAYLIST,
  };
}
