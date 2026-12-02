'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

const moods = [
  { name: 'All tracks', accent: '#c78d70', note: 'Follow the sound from the beginning.' },
  { name: 'After dark', accent: '#c78d70', note: 'For the hours that refuse to end.' },
  { name: 'Heartbreak', accent: '#b98aab', note: 'When the conversation is over, but you are not.' },
  { name: 'Long drive', accent: '#7fa3a2', note: 'For taking the long way home.' },
];

const releases = [
  { id: '1IGkLnU0hXGfxpRAs4PMGf', title: 'Leave Me Alone', date: 'Latest single', image: '/leavemealone.webp', quote: 'Leave me alone. Don’t leave me alone.', moods: ['Heartbreak', 'After dark'], accent: '#c78d70' },
  { id: '11iZRBxAH3UAKWttr9L9dF', title: 'Cathedral', date: 'Single', image: '/cover4.webp', quote: 'This is my cathedral, where all my ghosts remain.', moods: ['After dark'], accent: '#b98aab' },
  { id: '2bHUTKRBxnVq4MNF4ngvC4', title: 'Still Get Close', date: 'Single', image: '/cover3.webp', quote: 'One touch. That’s enough.', moods: ['Heartbreak', 'After dark'], accent: '#bd8068', audio: '/Still-Get-Close.mp3' },
  { id: '6UOYiUahxxA4wWBawrfmzY', title: 'Half Real', date: 'Single', image: '/halfreal-2.webp', quote: 'You move like static in my room.', moods: ['Heartbreak', 'After dark'], accent: '#c86673', audio: '/Half-Real.mp3' },
  { id: '1EG19rhMAOtv57SfzxfG6V', title: 'Deep End', date: 'Single', image: '/deepend.webp', quote: 'The water’s cold, the moon is high.', moods: ['Long drive', 'After dark'], accent: '#6d9698', audio: '/Deep-End.mp3' },
];

const datedReleases = [
  { title: 'Deep End', date: '2024', image: '/deepend.webp', releaseId: '1EG19rhMAOtv57SfzxfG6V' },
  { title: 'Half Real', date: '08 May 2026', image: '/halfreal-2.webp', releaseId: '6UOYiUahxxA4wWBawrfmzY' },
  { title: 'Still Get Close', date: '03 July 2026', image: '/cover3.webp', releaseId: '2bHUTKRBxnVq4MNF4ngvC4' },
];

function PlayIcon({ paused = false }: { paused?: boolean }) {
  return paused ? (
    <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true"><rect x="4" y="3" width="4" height="14" rx="1" /><rect x="12" y="3" width="4" height="14" rx="1" /></svg>
  ) : (
    <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M6 3.8c0-.8.9-1.3 1.6-.9l9 5.2a1 1 0 010 1.8l-9 5.2c-.7.4-1.6-.1-1.6-.9V3.8z" /></svg>
  );
}

function Visualizer({ active }: { active: boolean }) {
  return (
    <div className={`visualizer-bars ${active ? 'is-active' : ''}`} role="img" aria-label={active ? 'Audio visualizer active' : 'Audio visualizer idle'}>
      {Array.from({ length: 18 }, (_, index) => <span key={index} />)}
    </div>
  );
}

export default function Music() {
  const [activeMood, setActiveMood] = useState('All tracks');
  const [activeRelease, setActiveRelease] = useState<(typeof releases)[number] | null>(null);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentMood = moods.find((mood) => mood.name === activeMood) ?? moods[0];
  const matchingReleases = activeMood === 'All tracks' ? releases : releases.filter((release) => release.moods.includes(activeMood));
  const moodPick = matchingReleases[0];

  const selectMood = (mood: (typeof moods)[number]) => {
    setActiveMood(mood.name);
    document.documentElement.style.setProperty('--artist-accent', mood.accent);
  };

  const selectRelease = (release: (typeof releases)[number]) => {
    audioRef.current?.pause();
    audioRef.current = null;
    setIsPlaying(false);
    setActiveRelease(release);
    setPlayerOpen(false);
    document.documentElement.style.setProperty('--artist-accent', release.accent);
  };

  const closePlayer = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    setPlayerOpen(false);
    setActiveRelease(null);
  };

  const collapsePlayer = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    setPlayerOpen(false);
  };

  return (
    <section id="music" className="scroll-enter relative scroll-mt-24 overflow-hidden bg-[#100d0c] px-5 py-16 text-[#f5eee7] sm:px-10 sm:py-24 lg:px-16">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-7 flex flex-col gap-4 border-b border-white/15 pb-6 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#c78d70]">The songs · find your frequency</p><h2 className="font-serif text-4xl font-medium tracking-[-0.04em] sm:text-7xl">Enter the sound</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">Choose a mood, then find the track that sounds like it.</p>
        </div>

        <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter releases by mood">
          {moods.map((mood) => (
            <button key={mood.name} type="button" onClick={() => selectMood(mood)} aria-pressed={activeMood === mood.name} className={`mood-chip rounded-full border px-4 py-2 text-xs transition-colors ${activeMood === mood.name ? 'is-active' : 'border-white/20 text-white/55 hover:border-white/45 hover:text-white'}`}>
              {mood.name}
            </button>
          ))}
        </div>

        <div className="mood-stage mb-8 flex min-h-[72px] items-center gap-3 rounded-xl border border-white/10 px-4 py-3 sm:mb-9 sm:px-5" aria-live="polite">
          {moodPick && <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md"><Image src={moodPick.image} alt="" fill sizes="48px" className="object-cover" /></div>}
          <div><p className="text-[10px] uppercase tracking-[0.16em] text-white/40">{moodPick ? `Start here · ${moodPick.title}` : 'Your collection'}</p><p className="mt-1 text-sm text-white/70">{currentMood.note}</p></div>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-5">
          {matchingReleases.map((release, index) => (
            <article key={release.id} className="release-card min-w-0">
              <button type="button" onClick={() => selectRelease(release)} aria-label={`Select ${release.title}`} aria-pressed={activeRelease?.id === release.id} className="group block w-full touch-manipulation text-left">
                <div className={`relative aspect-square overflow-hidden rounded-lg bg-white/5 sm:rounded-xl ${activeRelease?.id === release.id ? 'ring-2 ring-[var(--artist-accent)] ring-offset-2 ring-offset-[#100d0c]' : ''}`}>
                  <Image src={release.image} alt={`${release.title} cover art`} fill sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 20vw" className="release-art object-cover" />
                  <span className="absolute left-2 top-2 text-[9px] uppercase tracking-[0.15em] text-white/75 sm:left-3 sm:top-3">0{index + 1}</span>
                  <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-black/65 text-white sm:bottom-3 sm:right-3 sm:h-11 sm:w-11" aria-hidden="true"><PlayIcon paused={activeRelease?.id === release.id && isPlaying} /></span>
                </div>
                <span className="mt-2 block truncate font-serif text-base sm:mt-3 sm:text-2xl">{release.title}</span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.1em] text-white/45 sm:text-[10px] sm:tracking-[0.12em]">{release.date}</span>
              </button>
              <blockquote className="release-lyric mt-2 text-[11px] italic leading-relaxed text-white/60 sm:text-xs">“{release.quote}”</blockquote>
            </article>
          ))}
        </div>

        <section className="mt-14 border-t border-white/15 pt-7 sm:mt-16" aria-labelledby="release-timeline-title">
          <div className="mb-6 flex items-end justify-between gap-4"><div><p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#c78d70]">The catalog</p><h3 id="release-timeline-title" className="font-serif text-3xl sm:text-4xl">A short timeline</h3></div><span className="text-[9px] uppercase tracking-[0.14em] text-white/35">Selected dates</span></div>
          <ol className="release-timeline grid grid-cols-1 gap-3 sm:grid-cols-3">
            {datedReleases.map((entry, index) => (
              <li key={entry.title}>
                <button type="button" onClick={() => selectRelease(releases.find((release) => release.id === entry.releaseId)!)} className="timeline-card flex w-full items-center gap-3 rounded-xl border border-white/10 p-3 text-left transition-colors hover:border-[var(--artist-accent)]">
                  <span className="text-[9px] text-white/35">0{index + 1}</span>
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md"><Image src={entry.image} alt="" fill sizes="44px" className="object-cover" /></div>
                  <span className="min-w-0 flex-1"><span className="block truncate font-serif text-base">{entry.title}</span><span className="mt-1 block text-[9px] uppercase tracking-[0.1em] text-white/40">{entry.date}</span></span>
                  <span className="h-px w-5 bg-white/20" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6 sm:mt-10">
          <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#d7a384] px-4 py-2.5 text-xs font-medium text-[#211a17] transition-colors hover:bg-[#e7c0a5] sm:px-5 sm:py-3 sm:text-sm">All music on Spotify</a>
          <a href="https://music.apple.com/ua/artist/fenko/1895075050" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2.5 text-xs transition-colors hover:border-[#d7a384] hover:text-[#d7a384] sm:px-5 sm:py-3 sm:text-sm">Apple Music</a>
        </div>
      </div>

      {activeRelease && (
        <aside aria-label={`Player for ${activeRelease.title}`} className={`player-dock relative mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#171311] p-3 shadow-xl shadow-black/30 sm:fixed sm:inset-x-6 sm:bottom-5 sm:z-[60] sm:mt-0 sm:p-4 ${playerOpen ? 'min-h-[196px]' : 'h-[76px]'}`}>
          <div className="mb-3 flex h-11 items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md"><Image src={activeRelease.image} alt="" fill sizes="44px" className="object-cover" /></div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{activeRelease.title}</p><p className="text-[10px] uppercase tracking-[0.12em] text-white/45">FENKO · {activeRelease.audio ? 'Local audio' : 'Spotify'}</p></div>
            {!playerOpen && <button type="button" onClick={() => setPlayerOpen(true)} className="rounded-full bg-[#c78d70] px-4 py-2 text-xs font-semibold text-[#201713]">Open</button>}
            <button type="button" onClick={playerOpen ? collapsePlayer : closePlayer} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-lg text-white/70 transition-colors hover:border-[#d7a384] hover:text-[#d7a384]" aria-label={playerOpen ? 'Close player' : 'Dismiss selection'}>{playerOpen ? '−' : '×'}</button>
          </div>

          {playerOpen && activeRelease.audio && (
            <div className="player-visualizer">
              <div className="mb-2 flex items-center justify-between"><span className="text-[9px] uppercase tracking-[0.16em] text-white/45">Live sound</span><span className="text-[9px] uppercase tracking-[0.16em] text-[var(--artist-accent)]">{isPlaying ? 'Playing' : 'Ready'}</span></div>
              <Visualizer active={isPlaying} />
              <audio ref={audioRef} className="mt-3 block w-full" controls preload="none" src={activeRelease.audio} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)} />
            </div>
          )}

          {playerOpen && !activeRelease.audio && (
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.14em] text-white/45">Play on Spotify</p>
              <iframe key={activeRelease.id} title={`Play ${activeRelease.title} on Spotify`} className="block w-full" style={{ borderRadius: '10px' }} src={`https://open.spotify.com/embed/track/${activeRelease.id}?utm_source=generator`} height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            </div>
          )}
        </aside>
      )}
    </section>
  );
}
