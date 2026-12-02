export default function Rotation() {
  return (
    <section id="rotation" className="bg-[#c5a48e] px-6 py-24 text-[#211a17] sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#704632]">On repeat</p>
            <h2 className="font-serif text-5xl font-medium leading-[0.95] tracking-[-0.06em] sm:text-7xl">A playlist for<br /><span className="font-serif italic">the long way home.</span></h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-[#49382e]">Tracks in FENKO’s current rotation: late-night discoveries, old favorites and sounds that make their way into the next song.</p>
            <a href="https://open.spotify.com/playlist/4cy88PJ0imBgxlQ9a2MkAz" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#211a17] px-6 text-sm font-medium text-[#f5eee7] transition-colors hover:bg-[#704632]">Open playlist ↗</a>
          </div>
          <div className="lg:col-span-7">
            <iframe title="FENKO's current playlist on Spotify" style={{ borderRadius: '14px' }} src="https://open.spotify.com/embed/playlist/4cy88PJ0imBgxlQ9a2MkAz?utm_source=generator" width="100%" height="352" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
