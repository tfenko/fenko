export default function HeroPreview() {
  return (
    <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-4 text-xs sm:mt-8 sm:pt-5 sm:text-sm">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c78d70]" aria-hidden="true" />
      <p className="text-white/55">
        <span className="mr-2 uppercase tracking-[0.16em] text-[#c78d70]">2027</span>
        New releases on the way
      </p>
    </div>
  );
}
