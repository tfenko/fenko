import Image from 'next/image';

const musicLinks = [
  { name: 'Spotify', url: 'https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS?si=jpGzjHaHSsWz7knbsVIPDQ' },
  { name: 'Apple Music', url: 'https://music.apple.com/ua/artist/fenko/1895075050' },
  { name: 'YouTube', url: 'https://music.youtube.com/@Fenkomus' },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-[#11110f] text-[#f4f1e9] sm:min-h-screen">
      <Image
        src="/vibe.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#11110f]/95 via-[#11110f]/65 to-[#11110f]/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#11110f]/80 via-transparent to-[#11110f]/20" />

      <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-32 sm:px-10 sm:pb-28 lg:px-16">
        <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#d3f36b]">
          <span className="h-px w-8 bg-[#d3f36b]" />
          Independent artist · Lviv, Ukraine
        </p>
        <h1 className="max-w-5xl text-[clamp(4.5rem,15vw,12rem)] font-semibold leading-[0.78] tracking-[-0.09em]">
          FENKO<span className="text-[#d3f36b]">.</span>
        </h1>
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-white/75 sm:text-xl">
            Alternative R&B for the hours that stay with you.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS?si=jpGzjHaHSsWz7knbsVIPDQ" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#d3f36b] px-6 text-sm font-semibold text-[#171812] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3f36b]">
              Play on Spotify <span aria-hidden="true" className="ml-3">↗</span>
            </a>
            <a href="#music" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Explore releases <span aria-hidden="true" className="ml-3">↓</span>
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 pt-5 text-xs uppercase tracking-[0.12em] text-white/55">
          {musicLinks.map((link) => (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#d3f36b]">{link.name} ↗</a>
          ))}
        </div>
      </div>
    </section>
  );
}
