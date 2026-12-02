import Image from 'next/image';

const releases = [
  { title: 'Leave Me Alone', date: 'Latest single', image: '/leavemealone.webp', href: 'https://open.spotify.com/track/1IGkLnU0hXGfxpRAs4PMGf' },
  { title: 'Cathedral', date: 'Single', image: '/cover4.webp', href: 'https://open.spotify.com/track/11iZRBxAH3UAKWttr9L9dF' },
  { title: 'Still Get Close', date: 'Single', image: '/cover3.webp', href: 'https://open.spotify.com/track/2bHUTKRBxnVq4MNF4ngvC4' },
  { title: 'Half Real', date: 'Single', image: '/halfreal-2.webp', href: 'https://open.spotify.com/track/6UOYiUahxxA4wWBawrfmzY' },
  { title: 'Deep End', date: 'Single', image: '/deepend.webp', href: 'https://open.spotify.com/track/1EG19rhMAOtv57SfzxfG6V' },
];

export default function Music() {
  return (
    <section id="music" className="bg-[#15110f] px-6 py-24 text-[#f5eee7] sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col gap-5 border-b border-white/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#d09878]">The songs</p><h2 className="text-5xl font-medium tracking-[-0.06em] sm:text-7xl">Selected releases</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">A starting point. Listen to the latest singles and follow the sound as it unfolds.</p>
        </div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {releases.map((release, index) => (
            <a key={release.title} href={release.href} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d09878]">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-white/5">
                <Image src={release.image} alt={`${release.title} cover art`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-[#d09878] text-xl text-[#201713] opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" aria-hidden="true">↗</span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div><h3 className="text-xl font-medium tracking-tight sm:text-2xl">{release.title}</h3><p className="mt-1 text-sm text-white/45">{release.date}</p></div>
                <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#d09878]">Listen ↗</span>
              </div>
            </a>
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
