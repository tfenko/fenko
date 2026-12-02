import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="bg-[#e9e0d6] px-6 py-24 text-[#211a17] sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:items-center lg:gap-20">
        <div className="relative aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-[1.25rem] bg-[#c9b9aa] md:col-span-5 md:mx-auto">
          <Image src="/ava2.webp" alt="FENKO artist portrait" fill sizes="(max-width: 768px) 90vw, 400px" quality={100} className="object-cover object-center" />
          <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/65 to-transparent px-5 pb-5 pt-16 text-[10px] uppercase tracking-[0.18em] text-white/80"><span>FENKO</span><span>Lviv, UA</span></div>
        </div>
        <div className="md:col-span-7">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b6249]">A little about the artist</p>
          <h2 className="max-w-3xl font-serif text-5xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-7xl">A world built for the hours <span className="font-serif italic text-[#9b6249]">after dark.</span></h2>
          <div className="mt-9 max-w-2xl space-y-5 text-base leading-relaxed text-[#62564f] sm:text-lg">
            <p>FENKO is an independent artist and producer from Lviv, Ukraine, making alternative R&amp;B with a cinematic edge.</p>
            <p>Intimate vocals, shadowy textures and honest songwriting turn fleeting moments into songs that linger long after the night is over.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-5 border-t border-[#211a17]/15 pt-5 text-sm">
            <div><span className="block text-[#8a7e75]">Based in</span><span className="mt-1 block font-medium">Lviv, Ukraine</span></div>
            <div><span className="block text-[#8a7e75]">Sound</span><span className="mt-1 block font-medium">Alternative R&amp;B</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
