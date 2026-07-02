"use client";

import { useRef, useState } from "react";
import { Waves } from "lucide-react";

/**
 * Ambient ocean-sound toggle.
 *
 * IMPORTANT: there is no audio file wired in yet. The component is fully
 * functional — toggling play/pause, swapping the icon and styling — but
 * it has nothing to actually play because no licensed ocean-ambience
 * track was supplied for this build. Dropping any royalty-free audio
 * file into /public/audio/ocean-ambience.mp3 makes this work immediately;
 * no code changes needed beyond what's already here.
 */
export default function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function toggleSound() {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Browsers block autoplay until a user gesture; this catch
        // simply prevents an unhandled promise rejection in that case.
      });
    }
    setIsPlaying((p) => !p);
  }

  return (
    <>
      <audio ref={audioRef} loop src="/audio/ocean-ambience.mp3" />
      <button
        onClick={toggleSound}
        aria-label={isPlaying ? "Mute ambient ocean sounds" : "Play ambient ocean sounds"}
        title="Toggle ambient ocean sounds"
        className={`fixed bottom-8 right-8 z-[99] w-[52px] h-[52px] rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_8px_32px_rgba(14,58,95,0.12)] hover:scale-[1.08] hover:shadow-[0_12px_40px_rgba(14,58,95,0.18)] backdrop-blur-xl border ${
          isPlaying
            ? "bg-turquoise/15 border-turquoise/40"
            : "bg-cream/90 border-deep-ocean/10"
        }`}
      >
        <Waves size={20} className="text-deep-ocean" strokeWidth={1.5} />
      </button>
    </>
  );
}
