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
  { id: '1IGkLnU0hXGfxpRAs4PMGf', title: 'Leave Me Alone', date: 'Latest single', image: '/leavemealone.webp', quote: 'Leave me alone. Don’t leave me alone.', moods: ['Heartbreak', 'After dark'], accent: '#c78d70', audio: '/Leave-Me-Alone.mp3' },
  { id: '11iZRBxAH3UAKWttr9L9dF', title: 'Cathedral', date: 'Single', image: '/cover4.webp', quote: 'This is my cathedral, where all my ghosts remain.', moods: ['After dark'], accent: '#b98aab', audio: '/My-Cathedral.mp3' },
  { id: '2bHUTKRBxnVq4MNF4ngvC4', title: 'Still Get Close', date: 'Single', image: '/cover3.webp', quote: 'One touch. That’s enough.', moods: ['Heartbreak', 'After dark'], accent: '#bd8068', audio: '/Still-Get-Close.mp3' },
  { id: '6UOYiUahxxA4wWBawrfmzY', title: 'Half Real', date: 'Single', image: '/halfreal-2.webp', quote: 'You move like static in my room.', moods: ['Heartbreak', 'After dark'], accent: '#c86673', audio: '/Half-Real.mp3' },
  { id: '1EG19rhMAOtv57SfzxfG6V', title: 'Deep End', date: 'Single', image: '/deepend.webp', quote: 'The water’s cold, the moon is high.', moods: ['Long drive', 'After dark'], accent: '#6d9698', audio: '/Deep-End.mp3' },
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
  const [volume, setVolume] = useState(0.8);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentMood = moods.find((mood) => mood.name === activeMood) ?? moods[0];
  const matchingReleases = activeMood === 'All tracks' ? releases : releases.filter((release) => release.moods.includes(activeMood));
  const moodPick = matchingReleases[0];
  const stageRelease = activeRelease ?? moodPick;

  const selectMood = (mood: (typeof moods)[number]) => {
    setActiveMood(mood.name);
    document.documentElement.style.setProperty('--artist-accent', mood.accent);
  };

  const selectRelease = (release: (typeof releases)[number]) => {
    const sameTrack = activeRelease?.id === release.id;
    if (sameTrack) {
      if (isPlaying) audioRef.current?.pause();
      else void audioRef.current?.play().catch(() => {});
      return;
    }

    audioRef.current?.pause();
    document.documentElement.style.setProperty('--artist-accent', release.accent);
    setActiveRelease(release);
    setIsPlaying(false);
    const audio = new Audio(release.audio);
    audio.volume = volume;
    audioRef.current = audio;
    audio.onplay = () => setIsPlaying(true);
    audio.onpause = () => setIsPlaying(false);
    audio.onended = () => {
      setIsPlaying(false);
      const nextIndex = (releases.findIndex((track) => track.id === release.id) + 1) % releases.length;
      selectRelease(releases[nextIndex]);
    };
    void audio.play().catch(() => setIsPlaying(false));
  };

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else void audioRef.current.play().catch(() => {});
  };

  const changeTrack = (direction: -1 | 1) => {
    if (!activeRelease) return;
    const index = releases.findIndex((track) => track.id === activeRelease.id);
    selectRelease(releases[(index + direction + releases.length) % releases.length]);
  };

  const changeVolume = (value: number) => {
    const nextVolume = Math.max(0, Math.min(1, value));
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  };

  const closePlayer = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    setActiveRelease(null);
  };


  return (
    <section id="music" className="relative scroll-mt-24 bg-[#100d0c] px-5 py-16 text-[#f5eee7] sm:px-10 sm:py-24 lg:px-16">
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
          {stageRelease && <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md"><Image src={stageRelease.image} alt="" fill sizes="48px" className="object-cover" /></div>}
          <div className="min-w-0 flex-1"><p className="truncate text-[10px] uppercase tracking-[0.16em] text-white/40">{activeRelease ? `${isPlaying ? 'Now playing' : 'Selected'} · ${activeRelease.title}` : moodPick ? `Start here · ${moodPick.title}` : 'Your collection'}</p><p className="mt-1 truncate text-sm text-white/70">{activeRelease ? (isPlaying ? 'Sound in motion.' : 'Ready when you are.') : currentMood.note}</p></div>
          <div className="ml-auto w-16 shrink-0 sm:w-32"><Visualizer active={Boolean(isPlaying && activeRelease?.audio)} /></div>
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

        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6 sm:mt-10">
          <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#d7a384] px-4 py-2.5 text-xs font-medium text-[#211a17] transition-colors hover:bg-[#e7c0a5] sm:px-5 sm:py-3 sm:text-sm">All music on Spotify</a>
          <a href="https://music.apple.com/ua/artist/fenko/1895075050" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2.5 text-xs transition-colors hover:border-[#d7a384] hover:text-[#d7a384] sm:px-5 sm:py-3 sm:text-sm">Apple Music</a>
        </div>
      </div>

      {activeRelease && (
        <aside aria-label={`Player for ${activeRelease.title}`} className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl items-center gap-1.5 rounded-2xl border border-white/15 bg-[#171311]/95 px-2.5 py-2 shadow-xl shadow-black/50 backdrop-blur-xl [padding-bottom:max(0.5rem,env(safe-area-inset-bottom))] sm:inset-x-6 sm:bottom-5 sm:gap-3 sm:px-4" style={{ "--track-accent": activeRelease.accent } as React.CSSProperties}>
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md sm:h-11 sm:w-11"><Image src={activeRelease.image} alt="" fill sizes="44px" className="object-cover" /></div>
          <div className="min-w-0 w-16 shrink-0 sm:w-36"><p className="truncate text-[11px] font-medium sm:text-sm">{activeRelease.title}</p><p className="hidden text-[9px] uppercase tracking-[0.12em] text-white/45 sm:block">FENKO · NOW PLAYING</p></div>
          <button type="button" onClick={() => changeTrack(-1)} aria-label="Previous track" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/75 hover:bg-white/10 hover:text-white"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M6 5h2v14H6zm13 1v12L9 12z" /></svg></button>
          <button type="button" onClick={togglePlayback} aria-label={isPlaying ? 'Pause' : 'Play'} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--track-accent)] text-[#211a17] transition-colors"><PlayIcon paused={isPlaying} /></button>
          <button type="button" onClick={() => changeTrack(1)} aria-label="Next track" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/75 hover:bg-white/10 hover:text-white"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M16 5h2v14h-2zM5 6v12l10-6z" /></svg></button>
          <div className="hidden min-w-0 flex-1 sm:block"><Visualizer active={isPlaying} /></div>
          <label className="hidden shrink-0 items-center gap-1 text-white/60 sm:flex" aria-label="Volume"><svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm12.5 3a3.5 3.5 0 00-2-3.16v6.32a3.5 3.5 0 002-3.16zm-2-8.5v2.06a7 7 0 010 12.88v2.06a9 9 0 000-17z" /></svg><input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => changeVolume(Number(event.target.value))} className="w-10 accent-[var(--track-accent)] sm:w-20" /></label>
          <button type="button" onClick={closePlayer} aria-label="Close player" className="grid h-8 w-7 shrink-0 place-items-center rounded-full text-lg text-white/45 hover:bg-white/10 hover:text-white">×</button>
        </aside>
      )}
    </section>
  );
}
