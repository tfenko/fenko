const socials = [
  { name: 'Spotify', href: 'https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS' },
  { name: 'Apple Music', href: 'https://music.apple.com/ua/artist/fenko/1895075050' },
  { name: 'SoundCloud', href: 'https://soundcloud.com/fenkomus' },
  { name: 'YouTube', href: 'https://music.youtube.com/@Fenkomus' },
  { name: 'Instagram', href: 'https://www.instagram.com/fenkomus' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@fenkomus' },
];

export default function Footer() {
  return (
    <footer className="bg-[#15110f] px-6 pb-8 pt-20 text-[#f5eee7] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2 md:items-end">
          <div><p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[#d09878]">Keep in touch</p><h2 className="font-serif text-4xl font-medium tracking-[-0.05em] sm:text-6xl">Stay close to the music.</h2></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
            {socials.map((link) => <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/65 transition-colors hover:text-[#d09878]">{link.name} ↗</a>)}
            <a href="mailto:fenkomus@gmail.com" className="text-sm text-white/65 transition-colors hover:text-[#d09878]">Email ↗</a>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[11px] uppercase tracking-[0.13em] text-white/40 sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} FENKO</span><span>Independent artist · Lviv, Ukraine</span></div>
      </div>
    </footer>
  );
}
