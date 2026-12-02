import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="scroll-enter bg-[#100d0c] px-6 py-14 text-[#f5eee7] sm:px-10 sm:py-16 lg:px-16">
      <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-[220px_1fr] md:items-center lg:gap-12">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white/5 md:max-w-[220px]">
          <Image src="/ava2.png" alt="FENKO artist portrait" fill sizes="(max-width: 768px) 80vw, 220px" className="object-cover object-center" />
          <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 text-[9px] uppercase tracking-[0.16em] text-white/75"><span>FENKO</span><span>Lviv, UA</span></div>
        </div>
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c78d70]">A little about the artist</p>
          <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[0.98] tracking-[-0.05em] sm:text-6xl">A world built for the hours <span className="font-serif italic text-[#c78d70]">after dark.</span></h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">FENKO is an independent artist and producer from Lviv, Ukraine, making alternative R&amp;B with a cinematic edge. Intimate vocals and shadowy textures turn fleeting moments into songs that linger.</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-4 text-xs"><span><span className="text-white/40">Based in</span><span className="ml-2">Lviv, Ukraine</span></span><span><span className="text-white/40">Sound</span><span className="ml-2">Alternative R&amp;B</span></span></div>
        </div>
      </div>
    </section>
  );
}
