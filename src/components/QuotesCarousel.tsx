import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { INSPIRATIONAL_QUOTES } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function QuotesCarousel() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = INSPIRATIONAL_QUOTES.length;
  const activeQuote = INSPIRATIONAL_QUOTES[index];

  const handleNext = () => setIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  return (
    <section
      id="quotes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[#360910] relative overflow-hidden border-b border-[#D9A73D]/25 py-16 text-[#FBF6EE] sm:py-20 lg:py-24"
    >
      {/* Subtle symmetrical sacred corner lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-6 rounded-2xl border border-[#D9A73D]/15"
      />

      <div
        ref={ref}
        className={`reveal-section relative mx-auto max-w-[920px] px-6 text-center sm:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <p className="text-xs font-semibold tracking-wider text-[#EBD191]">
          Words of Inspiration
        </p>

        {/* Ornate Typographic Opening Quotation Mark */}
        <div
          aria-hidden="true"
          className="mt-4 font-editorial text-7xl leading-none text-[#D9A73D]/60 select-none sm:text-8xl"
        >
          “
        </div>

        <div className="min-h-[140px] flex flex-col items-center justify-center sm:min-h-[156px]">
          <blockquote
            key={index}
            className="animate-quote-in text-balance text-2xl font-medium leading-relaxed text-[#FBF6EE] sm:text-3xl lg:text-[2.1rem]"
            style={{
              fontFamily:
                activeQuote.language === 'mr'
                  ? 'var(--font-deva-serif)'
                  : 'var(--font-display)',
              fontStyle: activeQuote.language === 'en' ? 'italic' : 'normal',
            }}
          >
            {activeQuote.text}
          </blockquote>

          <p
            key={`label-${index}`}
            className="animate-quote-in mt-5 text-xs font-medium tracking-wide text-[#EBD191]/85 sm:text-sm"
            style={{
              fontFamily:
                activeQuote.language === 'mr'
                  ? 'var(--font-deva-sans)'
                  : 'var(--font-sans)',
            }}
          >
            — {activeQuote.label}
          </p>
        </div>

        {/* Accessible Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous quote"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D9A73D]/40 text-[#EBD191] transition-colors hover:bg-[#D9A73D] hover:text-[#2C070D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD191]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Select inspirational quote"
          >
            {INSPIRATIONAL_QUOTES.map((q, i) => (
              <button
                key={q.text}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show quote ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD191] ${
                  i === index
                    ? 'w-8 bg-[#D9A73D]'
                    : 'w-2 bg-[#EBD191]/35 hover:bg-[#EBD191]/65'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next quote"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D9A73D]/40 text-[#EBD191] transition-colors hover:bg-[#D9A73D] hover:text-[#2C070D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD191]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play quote slideshow' : 'Pause quote slideshow'}
            className="ml-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D9A73D]/25 text-[#EBD191]/80 transition-colors hover:border-[#D9A73D]/60 hover:text-[#FBF6EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD191]"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
