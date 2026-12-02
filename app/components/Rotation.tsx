'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Rotation() {
  const [playerLoaded, setPlayerLoaded] = useState(false);
  return (
    <section id="rotation" className="scroll-enter bg-[#191311] px-6 py-16 text-[#f5eee7] sm:px-10 sm:py-20 lg:px-16">
      <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c78d70]">On repeat</p>
          <h2 className="font-serif text-4xl font-medium leading-[0.98] tracking-[-0.05em] sm:text-6xl">A playlist for <span className="italic text-[#c78d70]">the long way home.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">Late-night discoveries, old favorites and sounds that find their way into the next song.</p>
          <a href="https://open.spotify.com/playlist/4cy88PJ0imBgxlQ9a2MkAz" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm transition-colors hover:border-[#c78d70] hover:text-[#d7a384]">Open playlist</a>
        </div>
        {playerLoaded ? (
          <iframe title="FENKO's current playlist on Spotify" className="w-full" style={{ borderRadius: '14px' }} src="https://open.spotify.com/embed/playlist/4cy88PJ0imBgxlQ9a2MkAz?utm_source=generator" height="352" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
        ) : (
          <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#211b18] p-6 sm:min-h-[352px] sm:p-8">
            <Image src="/vibe.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#100d0c]/90 via-[#100d0c]/70 to-[#100d0c]/40" />
            <div className="relative z-10 flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c78d70]">FENKO · PLAYLIST</p>
                  <h3 className="mt-3 font-serif text-3xl text-[#f5eee7] sm:text-4xl">Noir Vibes</h3>
                  <p className="mt-2 text-sm text-white/65">Late-night sounds, handpicked for the long way home.</p>
                </div>
                <span className="text-xs text-white/55">Spotify</span>
              </div>
              <button type="button" onClick={() => setPlayerLoaded(true)} className="mt-8 inline-flex min-h-11 w-fit items-center gap-3 rounded-full bg-[#d7a384] px-5 text-sm font-medium text-[#211a17] transition-transform hover:scale-[1.02]">
                Open Spotify player <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
