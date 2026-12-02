'use client';

import { useState } from 'react';
import Image from 'next/image';

const releases = [
  { id: '1IGkLnU0hXGfxpRAs4PMGf', title: 'Leave Me Alone', date: 'Latest single', image: '/leavemealone.webp' },
  { id: '11iZRBxAH3UAKWttr9L9dF', title: 'Cathedral', date: 'Single', image: '/cover4.webp' },
  { id: '2bHUTKRBxnVq4MNF4ngvC4', title: 'Still Get Close', date: 'Single', image: '/cover3.webp' },
  { id: '6UOYiUahxxA4wWBawrfmzY', title: 'Half Real', date: 'Single', image: '/halfreal-2.webp' },
  { id: '1EG19rhMAOtv57SfzxfG6V', title: 'Deep End', date: 'Single', image: '/deepend.webp' },
];

function PlayIcon({ paused = false }: { paused?: boolean }) {
  return paused ? (
    <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
      <rect x="4" y="3" width="4" height="14" rx="1" />
      <rect x="12" y="3" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6 3.8c0-.8.9-1.3 1.6-.9l9 5.2a1 1 0 010 1.8l-9 5.2c-.7.4-1.6-.1-1.6-.9V3.8z" />
    </svg>
  );
}

export default function Music() {
  const [activeRelease, setActiveRelease] = useState<(typeof releases)[number] | null>(null);
  const [playerOpen, setPlayerOpen] = useState(false);

  return (
    <section id="music" className="scroll-enter relative scroll-mt-24 overflow-hidden bg-[#100d0c] px-5 py-16 text-[#f5eee7] sm:px-10 sm:py-24 lg:px-16">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col gap-4 border-b border-white/15 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#c78d70]">The songs · pick a mood</p><h2 className="font-serif text-4xl font-medium tracking-[-0.04em] sm:text-7xl">Enter the sound</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">Choose a track. Open it in the mini-player or continue to Spotify.</p>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-5">
          {releases.map((release, index) => (
            <button key={release.id} type="button" onClick={() => { setActiveRelease(release); setPlayerOpen(false); }} aria-label={`Select ${release.title}`} aria-pressed={activeRelease?.id === release.id} className="release-card group min-w-0 touch-manipulation text-left">
              <div className={`relative aspect-square overflow-hidden rounded-lg bg-white/5 sm:rounded-xl ${activeRelease?.id === release.id ? 'ring-2 ring-[#d7a384] ring-offset-2 ring-offset-[#100d0c]' : ''}`}>
                <Image src={release.image} alt="" fill sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 20vw" className="release-art object-cover sm:transition-transform sm:duration-300 sm:group-hover:scale-[1.03]" />
                <span className="absolute left-2 top-2 text-[9px] uppercase tracking-[0.15em] text-white/75 sm:left-3 sm:top-3">0{index + 1}</span>
                <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-black/65 text-white sm:bottom-3 sm:right-3 sm:h-11 sm:w-11" aria-hidden="true"><PlayIcon paused={activeRelease?.id === release.id} /></span>
              </div>
              <span className="mt-2 block truncate font-serif text-base sm:mt-3 sm:text-2xl">{release.title}</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.1em] text-white/45 sm:text-[10px] sm:tracking-[0.12em]">{release.date}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6 sm:mt-10">
          <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#d7a384] px-4 py-2.5 text-xs font-medium text-[#211a17] transition-colors hover:bg-[#e7c0a5] sm:px-5 sm:py-3 sm:text-sm">All music on Spotify</a>
          <a href="https://music.apple.com/ua/artist/fenko/1895075050" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2.5 text-xs transition-colors hover:border-[#d7a384] hover:text-[#d7a384] sm:px-5 sm:py-3 sm:text-sm">Apple Music</a>
        </div>
      </div>

      {activeRelease && (
        <aside aria-label={`Spotify player for ${activeRelease.title}`} className={`player-dock relative mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#171311] p-3 shadow-xl shadow-black/30 sm:fixed sm:inset-x-6 sm:bottom-5 sm:z-[60] sm:mt-0 sm:p-4 ${playerOpen ? 'h-[250px]' : 'h-[76px]'}`}>
          <div className="mb-2 flex h-11 items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md"><Image src={activeRelease.image} alt="" fill sizes="44px" className="object-cover" /></div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{activeRelease.title}</p><p className="text-[10px] uppercase tracking-[0.12em] text-white/45">FENKO · Spotify</p></div>
            {!playerOpen && <button type="button" onClick={() => setPlayerOpen(true)} className="rounded-full bg-[#c78d70] px-4 py-2 text-xs font-semibold text-[#201713]">Play</button>}
            <button type="button" onClick={() => playerOpen ? setPlayerOpen(false) : setActiveRelease(null)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-lg text-white/70 transition-colors hover:border-[#d7a384] hover:text-[#d7a384]" aria-label={playerOpen ? 'Collapse player' : 'Close player'}>{playerOpen ? '−' : '×'}</button>
          </div>
          {playerOpen && <iframe key={activeRelease.id} title={`Play ${activeRelease.title} on Spotify`} className="block w-full" style={{ borderRadius: '10px' }} src={`https://open.spotify.com/embed/track/${activeRelease.id}?utm_source=generator`} height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />}
        </aside>
      )}
    </section>
  );
}
