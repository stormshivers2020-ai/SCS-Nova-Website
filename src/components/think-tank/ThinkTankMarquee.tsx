export function ThinkTankMarquee() {
  const text = "THINK TANK COWORK";
  return (
    <div className="overflow-hidden border-t border-[#c5a059]/25 bg-[#111] py-3 sm:py-4" aria-hidden>
      <div className="flex justify-center gap-[0.12em] px-2 sm:gap-[0.18em]">
        {text.split("").map((char, i) =>
          char === " " ? (
            <span key={`space-${i}`} className="w-[0.35em]" />
          ) : (
            <span
              key={`${char}-${i}`}
              className="tt-marquee-letter font-display text-[1.35rem] leading-none text-[#f0d9a8] sm:text-[2rem] md:text-[2.75rem]"
            >
              {char}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
