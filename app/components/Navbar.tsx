'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Music', id: 'music' },
  { name: 'Playlist', id: 'rotation' },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/15 bg-[#171714]/85 px-5 py-3 text-white shadow-lg shadow-black/10 backdrop-blur-md sm:px-7">
        <a href="#" aria-label="FENKO home" className="text-lg font-bold tracking-[-0.08em]">FENKO<span className="text-[#d3f36b]">.</span></a>
        <div className="flex items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-4 text-xs font-medium sm:gap-7 sm:text-sm">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-white/70 transition-colors hover:text-[#d3f36b]">{item.name}</a>
            ))}
          </div>
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-sm text-white/80 transition-colors hover:border-[#d3f36b] hover:text-[#d3f36b]"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? '☼' : '☾'}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
