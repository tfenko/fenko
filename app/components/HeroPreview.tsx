'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroPreview() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const stop = () => {
      audioRef.current?.pause();
      if (audioRef.current) audioRef.current.currentTime = 0;
    };
    window.addEventListener('stop-new-release-preview', stop);
    return () => window.removeEventListener('stop-new-release-preview', stop);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      window.dispatchEvent(new Event('stop-artist-audio'));
      void audio.play().catch(() => setPlaying(false));
    }
  };

  return (
    <div className="mt-7 border-t border-white/15 pt-4 sm:mt-10 sm:pt-5">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#c78d70]">A note from FENKO</p>
      <p className="mt-2 font-serif text-xl text-white/90 sm:text-2xl">More music in 2027.</p>
      <p className="mt-1 text-sm text-white/55">New releases are on the way.</p>
    </div>
  );
}
