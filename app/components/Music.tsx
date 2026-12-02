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

export default function Music() {
  const [activeRelease, setActiveRelease] = useState<(typeof releases)[number] | null>(null);
  const [playerOpen, setPlayerOpen] = useState(false);

  return (
    <section id="music" className="relative scroll-mt-24 overflow-hidden bg-[#100d0c] px-6 py-20 text-[#f5eee7] sm:px-10 sm:py-24 lg:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full bg-[#6c3528]/15 blur-[110px]" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col gap-5 border-b border-white/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#c78d70]">The songs · pick a mood</p><h2 className="font-serif text-5xl font-medium tracking-[-0.04em] sm:text-7xl">Enter the sound</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">Choose a track. The artwork becomes the room; the player brings the music in.</p>
        </div>

        <div aria-live="polite" className="mb-10 flex min-h-20 items-center gap-4 rounded-xl border border-dashed border-white/15 px-5 text-sm text-white/45">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#d7a384]">♫</span>
          {activeRelease ? `Selected: ${activeRelease.title} · open the mini-player below` : 'Choose a cover below to open the player'}
        </div>

        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {releases.map((release, index) => (
            <button key={release.id} type="button" onClick={() => { setActiveRelease(release); setPlayerOpen(false); }} aria-label={`Select ${release.title}`} aria-pressed={activeRelease?.id === release.id} className="group text-left">
              <div className={`relative aspect-square overflow-hidden rounded-xl bg-white/5 transition ${activeRelease?.id === release.id ? 'ring-2 ring-[#d7a384] ring-offset-4 ring-offset-[#100d0c]' : ''}`}>
                <Image src={release.image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 20vw" className="object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-75" />
                <span className="absolute inset-0 grid place-items-center bg-black/0 text-3xl text-white opacity-0 transition group-hover:bg-black/20 group-hover:opacity-100 group-focus-visible:bg-black/20 group-focus-visible:opacity-100" aria-hidden="true">{activeRelease?.id === release.id ? '♫' : '▶'}</span>
                <span className="absolute left-3 top-3 text-[9px] uppercase tracking-[0.15em] text-white/70">0{index + 1}</span>
              </div>
              <span className="mt-3 block font-serif text-xl sm:text-2xl">{release.title}</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.12em] text-white/40">{release.date}</span>
            </button>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3 border-t border-white/15 pt-6">
          <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#d7a384] px-5 py-3 text-sm font-medium text-[#211a17] transition-colors hover:bg-[#e7c0a5]">All music on Spotify ↗</a>
          <a href="https://music.apple.com/ua/artist/fenko/1895075050" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-sm transition-colors hover:border-[#d7a384] hover:text-[#d7a384]">Apple Music ↗</a>
        </div>
      </div>

      {activeRelease && (
        <aside aria-label={`Spotify player for ${activeRelease.title}`} className={`fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#171311]/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl transition-[height] duration-200 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))] sm:inset-x-6 sm:bottom-5 sm:p-4 ${playerOpen ? 'h-[250px]' : 'h-[76px]'}`}>
          <div className="mb-2 flex h-11 items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md">
              <Image src={activeRelease.image} alt="" fill sizes="44px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{activeRelease.title}</p>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/45">FENKO · Spotify</p>
            </div>
            {!playerOpen && <button type="button" onClick={() => setPlayerOpen(true)} className="rounded-full bg-[#c78d70] px-4 py-2 text-xs font-semibold text-[#201713]">Play</button>}
            <button type="button" onClick={() => playerOpen ? setPlayerOpen(false) : setActiveRelease(null)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-lg text-white/70 transition-colors hover:border-[#d7a384] hover:text-[#d7a384]" aria-label={playerOpen ? 'Collapse player' : 'Close player'}>{playerOpen ? '−' : '×'}</button>
          </div>
          {playerOpen && <iframe key={activeRelease.id} title={`Play ${activeRelease.title} on Spotify`} className="block w-full" style={{ borderRadius: '10px' }} src={`https://open.spotify.com/embed/track/${activeRelease.id}?utm_source=generator`} height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />}
        </aside>
      )}
    </section>
  );
}
