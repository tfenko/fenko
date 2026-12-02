import Image from 'next/image';
import HeroPreview from './HeroPreview';

const platforms = [
  { name: 'Spotify', href: 'https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS' },
  { name: 'Apple Music', href: 'https://music.apple.com/ua/artist/fenko/1895075050' },
  { name: 'SoundCloud', href: 'https://soundcloud.com/fenkomus' },
  { name: 'YouTube', href: 'https://music.youtube.com/@Fenkomus' },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[72svh] items-center overflow-hidden bg-[#100d0c] text-[#f5eee7] sm:min-h-screen">
      <Image src="/vibe.png" alt="" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover object-center opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100d0c]/95 via-[#100d0c]/72 to-[#100d0c]/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100d0c] via-transparent to-[#100d0c]/45" />
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <span className="sound-ring sound-ring-one" />
        <span className="sound-ring sound-ring-two" />
        <span className="sound-ring sound-ring-three" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="hero-kicker mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#c78d70]"><span className="h-px w-10 bg-[#c78d70]" />Independent artist · Lviv, Ukraine</div>
        <h1 className="hero-title max-w-6xl font-serif text-[clamp(5rem,18vw,16rem)] font-medium leading-[0.76] tracking-[-0.09em]">FENKO</h1>
        <div className="mt-8 grid gap-8 sm:mt-12 border-t border-white/20 pt-7 md:grid-cols-12 md:items-end">
          <p className="hero-copy text-xl leading-snug text-white/75 sm:text-2xl md:col-span-5">Songs for the part of the night that stays with you.</p>
          <div className="hero-actions flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <a href="#music" className="inline-flex min-h-12 items-center rounded-full bg-[#c78d70] px-6 text-sm font-semibold text-[#201713] transition-colors hover:bg-[#e7c0a5]">Enter the sound</a>
            <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 text-sm text-white transition-colors hover:border-white hover:bg-white/10">Listen on Spotify</a>
          </div>
        </div>
        <div className="hero-platforms mt-8 flex flex-wrap gap-x-4 gap-y-3 text-[10px] uppercase tracking-[0.12em] text-white/55 sm:mt-14 sm:gap-x-7 sm:text-[11px] sm:tracking-[0.15em]">{platforms.map((p) => <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#d7a384]">{p.name}</a>)}</div>
        <HeroPreview />
      </div>
    </section>
  );
}
