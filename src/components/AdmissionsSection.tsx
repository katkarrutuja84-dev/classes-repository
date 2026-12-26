import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function AdmissionsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="admissions"
      className="bg-saffron-band relative overflow-hidden py-16 text-[#FCF9F4] sm:py-20"
    >
      <div
        ref={ref}
        className={`reveal-section relative mx-auto max-w-[1000px] px-4 text-center sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <p className="text-xs font-semibold tracking-wider text-[#FDE8C4]">
          New Academic Session
        </p>
        <h2 className="mt-2.5 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
          Admissions Open – 1st to 9th Standard
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#FFF3E2] sm:text-lg">
          Give your child the gift of quality education, personal attention, and
          a brighter future.
        </p>

        <div className="mx-auto mt-6 inline-block border-y border-white/30 px-6 py-2.5 text-sm font-semibold text-white sm:text-base">
          Affordable Fees – Contact Us for Fee Details.
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2C070D] px-8 py-3 text-sm font-semibold text-[#FBF6EE] transition-colors duration-200 hover:bg-[#4A0E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/55 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </section>
  );
}
