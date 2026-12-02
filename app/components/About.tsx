import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="bg-[#e9e6de] px-6 py-24 text-[#191a16] sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center lg:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#d6d2c8] md:col-span-5">
          <Image src="/ava2.webp" alt="FENKO artist portrait" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover object-center" />
        </div>
        <div className="md:col-span-7">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#72766a]">The artist</p>
          <h2 className="text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">After dark,<br /><span className="text-[#748c35]">FENKO finds a sound.</span></h2>
          <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-[#565950] sm:text-lg">
            <p>FENKO is a Lviv-based artist and producer making alternative R&B shaped by late-night moods, close-up stories, and cinematic soul.</p>
            <p>Minimal production leaves room for the details: a voice, a feeling, and the moment after everything else goes quiet.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#191a16]/15 pt-5 text-sm">
            <p><span className="text-[#85877f]">Based in</span> <span className="ml-2 font-medium">Lviv, Ukraine</span></p>
            <p><span className="text-[#85877f]">Sound</span> <span className="ml-2 font-medium">Alternative R&amp;B</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
