import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-sacred-warm relative overflow-hidden border-b border-[#B8860B]/20"
    >
      {/* Subtle geometric sacred line ornament */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        fill="none"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] text-[#B8860B] opacity-[0.07]"
      >
        <circle cx="210" cy="210" r="198" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="210" cy="210" r="158" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="210" cy="210" r="112" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M210 18L244 134L362 96L282 188L398 210L282 232L362 324L244 286L210 402L176 286L58 324L138 232L22 210L138 188L58 96L176 134L210 18Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1160px] px-4 pt-16 pb-14 text-center sm:px-6 lg:px-8 lg:pt-24 lg:pb-20">
        <p
          className="text-sm font-semibold tracking-wide text-[#9C3D0A]"
          style={{ fontFamily: 'var(--font-deva-serif)' }}
        >
          {SITE_CONFIG.mottoMarathi}
          <span aria-hidden="true" className="mx-2.5 text-[#B8860B]">
            ·
          </span>
          <span className="font-sans text-[13px] font-medium text-[#614346]">
            {SITE_CONFIG.nameEnglish}
          </span>
        </p>

        <h1
          className="mx-auto mt-5 max-w-4xl text-[clamp(2.25rem,4.6vw,3.9rem)] font-bold leading-[1.2] text-[#4A0E17]"
          style={{ fontFamily: 'var(--font-deva-serif)' }}
        >
          {SITE_CONFIG.taglineMarathi}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl font-editorial text-xl font-medium italic text-[#9C3D0A] sm:text-2xl">
          {SITE_CONFIG.taglineEnglish}
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4C3033] sm:text-[17px]">
          Quality Education for Students from 1st to 9th Standard. Guided with
          care, clarity, and individual attention in a warm, disciplined learning
          environment at Govardhan Colony, Satara.
        </p>

        {/* Unboxed Highlights */}
        <div className="mx-auto mt-8 max-w-2xl border-y border-[#B8860B]/25 py-4 text-sm font-medium text-[#4A0E17]">
          <p className="font-semibold text-[#9C3D0A]">
            16 Years of Teaching Experience
          </p>
          <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[#4C3033]">
            <span>Personal Attention</span>
            <span aria-hidden="true" className="text-[#B8860B]">|</span>
            <span>One-to-One Teaching</span>
            <span aria-hidden="true" className="text-[#B8860B]">|</span>
            <span>Affordable Fees</span>
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="#courses"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#4A0E17] px-8 py-3 text-sm font-semibold text-[#FBF6EE] transition-colors duration-200 hover:bg-[#9C3D0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
          >
            <span>Explore Our Classes</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-[#9C3D0A]/50 bg-[#FCF9F4] px-8 py-3 text-sm font-semibold text-[#4A0E17] transition-colors duration-200 hover:border-[#4A0E17] hover:bg-[#F4EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
          >
            Contact for Admission
          </a>
        </div>

        {/* Full-Width Key Institutional Summary Strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#B8860B]/25 pt-9 text-left sm:grid-cols-4 sm:text-center lg:mt-16">
          <div>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#4A0E17] sm:text-3xl">
              1st – 9th
            </p>
            <p className="mt-1 text-xs font-medium text-[#614346] sm:text-sm">
              Standard Academic Programs
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#9C3D0A] sm:text-3xl">
              16 Years
            </p>
            <p className="mt-1 text-xs font-medium text-[#614346] sm:text-sm">
              Dedicated Teaching Experience
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl font-bold text-[#4A0E17] sm:text-3xl">
              One-to-One
            </p>
            <p className="mt-1 text-xs font-medium text-[#614346] sm:text-sm">
              Individual Student Guidance
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl font-bold text-[#9C3D0A] sm:text-3xl">
              Satara
            </p>
            <p className="mt-1 text-xs font-medium text-[#614346] sm:text-sm">
              Govardhan Colony, Divyanagari
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
