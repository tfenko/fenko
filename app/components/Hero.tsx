import Image from 'next/image';

const platforms = [
  { name: 'Spotify', href: 'https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS' },
  { name: 'Apple Music', href: 'https://music.apple.com/ua/artist/fenko/1895075050' },
  { name: 'SoundCloud', href: 'https://soundcloud.com/fenkomus' },
  { name: 'YouTube', href: 'https://music.youtube.com/@Fenkomus' },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#15110f] text-[#f5eee7] sm:min-h-screen">
      <Image src="/vibe.webp" alt="" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover object-center opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#15110f]/95 via-[#15110f]/65 to-[#15110f]/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#15110f] via-transparent to-[#15110f]/35" />
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-12 pt-36 sm:px-10 sm:pb-16 lg:px-16">
        <div className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#d09878]">
          <span className="h-px w-10 bg-[#d09878]" /> Independent artist · Lviv, Ukraine
        </div>
        <h1 className="max-w-6xl text-[clamp(4rem,16vw,15rem)] font-medium leading-[0.76] tracking-[-0.09em]">FENKO</h1>
        <div className="mt-12 grid gap-8 border-t border-white/20 pt-7 md:grid-cols-12 md:items-end">
          <p className="text-xl leading-snug text-white/75 sm:text-2xl md:col-span-5">Songs for the part of the night that stays with you.</p>
          <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-[#d09878] px-6 text-sm font-semibold text-[#201713] transition-colors hover:bg-[#e7c0a5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d09878]">Listen now <span aria-hidden="true" className="ml-4">↗</span></a>
            <a href="#music" className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 text-sm text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore music <span aria-hidden="true" className="ml-4">↓</span></a>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.15em] text-white/55">
          {platforms.map((p) => <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#d09878]">{p.name} ↗</a>)}
        </div>
      </div>
    </section>
  );
}
