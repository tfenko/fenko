export default function Rotation() {
  return (
    <section id="rotation" className="scroll-enter bg-[#191311] px-6 py-16 text-[#f5eee7] sm:px-10 sm:py-20 lg:px-16">
      <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c78d70]">On repeat</p>
          <h2 className="font-serif text-4xl font-medium leading-[0.98] tracking-[-0.05em] sm:text-6xl">A playlist for <span className="italic text-[#c78d70]">the long way home.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">Late-night discoveries, old favorites and sounds that find their way into the next song.</p>
          <a href="https://open.spotify.com/playlist/4cy88PJ0imBgxlQ9a2MkAz" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm transition-colors hover:border-[#c78d70] hover:text-[#d7a384]">Open playlist</a>
        </div>
        <iframe title="FENKO's current playlist on Spotify" className="w-full" style={{ borderRadius: '14px' }} src="https://open.spotify.com/embed/playlist/4cy88PJ0imBgxlQ9a2MkAz?utm_source=generator" height="352" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
      </div>
    </section>
  );
}
