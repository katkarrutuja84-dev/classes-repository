import { MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { SwamiEmblem } from './SwamiEmblem';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2C070D] text-[#FBF6EE]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <SwamiEmblem className="h-12 w-12" variant="footer" />
              <div>
                <p
                  className="text-sm font-semibold text-[#EBD191]"
                  style={{ fontFamily: 'var(--font-deva-serif)' }}
                >
                  {SITE_CONFIG.mottoMarathi}
                </p>
                <p className="font-editorial text-lg font-bold text-[#FBF6EE]">
                  {SITE_CONFIG.nameEnglish}
                </p>
              </div>
            </div>

            <blockquote
              className="mt-6 max-w-sm border-t border-[#D9A73D]/25 pt-5 text-base leading-relaxed text-[#EBD191]"
              style={{ fontFamily: 'var(--font-deva-serif)' }}
            >
              “विद्यार्थ्यांच्या स्वप्नांना योग्य दिशा देणे हेच आमचे ध्येय आहे.”
            </blockquote>
            <p className="mt-2 text-xs text-[#FBF6EE]/65">
              Guided by {SITE_CONFIG.teacher.name} ({SITE_CONFIG.teacher.qualification}) · 16 Years Experience
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial text-base font-semibold text-[#EBD191]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#FBF6EE]/80 transition-colors hover:text-[#EBD191]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-editorial text-base font-semibold text-[#EBD191]">
              Contact & Location
            </h3>
            <div className="mt-4 space-y-4 text-sm text-[#FBF6EE]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A73D]" />
                <address className="not-italic leading-relaxed">
                  {SITE_CONFIG.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A73D]" />
                <div>
                  {SITE_CONFIG.contact.phoneHref ? (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="tabular-nums transition-colors hover:text-[#EBD191]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D9A73D]/20 pt-6 text-xs text-[#FBF6EE]/60 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.nameEnglish}. All rights reserved.
          </p>
          <p
            style={{ fontFamily: 'var(--font-deva-sans)' }}
            className="text-[#EBD191]/75"
          >
            {SITE_CONFIG.nameMarathi}
          </p>
        </div>
      </div>
    </footer>
  );
}
