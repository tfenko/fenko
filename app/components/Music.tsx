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

  return (
    <section id="music" className="scroll-mt-24 bg-[#15110f] px-6 py-24 text-[#f5eee7] sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col gap-5 border-b border-white/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#d09878]">The songs</p><h2 className="font-serif text-5xl font-medium tracking-[-0.04em] sm:text-7xl">Selected releases</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">Pick a release to hear it. Start with the latest single, then explore the back catalogue.</p>
        </div>

        {activeRelease && (
          <div id="now-playing" className="mb-12 grid gap-5 rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:grid-cols-[1fr_minmax(280px,420px)] sm:items-center sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#d09878]">Now playing on Spotify</p>
                <h3 className="mt-2 font-serif text-3xl">{activeRelease.title}</h3>
              </div>
              <button type="button" onClick={() => setActiveRelease(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-xl text-white/70 transition-colors hover:border-[#d09878] hover:text-[#d09878]" aria-label="Close player">×</button>
            </div>
            <iframe key={activeRelease.id} title={`Play ${activeRelease.title} on Spotify`} style={{ borderRadius: '12px' }} src={`https://open.spotify.com/embed/track/${activeRelease.id}?utm_source=generator`} width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
          </div>
        )}

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {releases.map((release) => (
            <article key={release.id} className="group">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-white/5">
                <Image src={release.image} alt={`${release.title} cover art`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <button type="button" onClick={() => setActiveRelease(release)} aria-label={`Play ${release.title}`} aria-pressed={activeRelease?.id === release.id} className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-[#d09878] text-lg text-[#201713] shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d09878]" >
                  {activeRelease?.id === release.id ? 'Ⅱ' : '▶'}
                </button>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div><h3 className="font-serif text-2xl font-medium tracking-tight sm:text-3xl">{release.title}</h3><p className="mt-1 text-sm text-white/55">{release.date}</p></div>
                <a href={`https://open.spotify.com/track/${release.id}`} target="_blank" rel="noopener noreferrer" className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#d09878] hover:text-[#e7c0a5]">Spotify ↗</a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3 border-t border-white/15 pt-7">
          <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#f5eee7] px-5 py-3 text-sm font-medium text-[#211a17] transition-colors hover:bg-[#d09878]">All music on Spotify ↗</a>
          <a href="https://music.apple.com/ua/artist/fenko/1895075050" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-sm transition-colors hover:border-[#d09878] hover:text-[#d09878]">Apple Music ↗</a>
        </div>
      </div>
    </section>
  );
}
