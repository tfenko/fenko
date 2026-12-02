const navItems = [
  { name: 'Music', id: 'music' },
  { name: 'About', id: 'about' },
  { name: 'Playlist', id: 'rotation' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/15 bg-[#171311]/80 px-5 py-3 text-[#f5eee7] shadow-lg shadow-black/10 backdrop-blur-md sm:px-7">
        <a href="#" aria-label="FENKO home" className="text-lg font-semibold tracking-[-0.08em]">FENKO<span className="text-[#d09878]">.</span></a>
        <div className="flex items-center gap-5 sm:gap-9">
          <div className="flex items-center gap-4 text-xs sm:gap-8 sm:text-sm">
            {navItems.map((item) => <a key={item.id} href={`#${item.id}`} className="text-white/70 transition-colors hover:text-[#d09878]">{item.name}</a>)}
          </div>
          <a href="https://open.spotify.com/artist/6DyQbxEBYocDwvxPvl2gBS" target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-[#d09878] px-5 py-2.5 text-xs font-semibold text-[#201713] transition-colors hover:bg-[#e7c0a5] sm:inline-flex">Listen ↗</a>
        </div>
      </nav>
    </header>
  );
}
