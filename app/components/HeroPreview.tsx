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
    <div className="mt-6">
      <button type="button" onClick={toggle} aria-pressed={playing} className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/20 bg-white/[0.03] px-4 text-left text-xs text-white/75 transition-colors hover:border-[#c78d70] hover:text-white">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#c78d70] text-[#201713]" aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
        <span><span className="block text-[9px] uppercase tracking-[0.14em] text-[#c78d70]">New single</span>{playing ? 'Pause preview' : 'Preview · Leave Me Alone'}</span>
      </button>
      <audio ref={audioRef} src="/tiser1.mp3" preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} className="hidden" aria-hidden="true" />
    </div>
  );
}
