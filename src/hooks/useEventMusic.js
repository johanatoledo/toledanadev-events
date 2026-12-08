
"use client";

import { useRef, useState } from "react";

export default function useEventMusic(source) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function playMusic() {
    if (!source || !audioRef.current) return;

    try {
      await audioRef.current.play();
    } catch {
      setIsPlaying(false);
    }
  }

  function pauseMusic() {
    audioRef.current?.pause();
  }

  function toggleMusic() {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      void playMusic();
    } else {
      pauseMusic();
    }
  }

  return {
    audioRef,
    isPlaying,
    setIsPlaying,
    playMusic,
    pauseMusic,
    toggleMusic,
  };
}
