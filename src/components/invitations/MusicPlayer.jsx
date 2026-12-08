
"use client";

import { Music2, VolumeX } from "lucide-react";

export default function MusicPlayer({
  source,
  controller,
  visible = true,
}) {
  if (!source) return null;

  const {
    audioRef,
    isPlaying,
    setIsPlaying,
    toggleMusic,
  } = controller;

  return (
    <>
      <audio
        ref={audioRef}
        src={source}
        preload="none"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      {visible && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
          className="fixed bottom-6 right-5 z-40 flex size-12 items-center justify-center rounded-full border border-[#B99B62] bg-[#263C32] text-[#F7F2E8] shadow-xl transition-transform hover:scale-105 sm:bottom-8 sm:right-8"
        >
          {isPlaying ? (
            <Music2 size={21} className="animate-pulse motion-reduce:animate-none" />
          ) : (
            <VolumeX size={21} />
          )}
        </button>
      )}
    </>
  );
}
