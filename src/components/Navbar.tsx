import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { SwamiEmblem } from './SwamiEmblem';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
      const offset = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= offset) {
          setActiveHash(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FBF6EE]/95 backdrop-blur-md border-b border-[#B8860B]/25'
          : 'bg-[#FBF6EE]/90 backdrop-blur-sm border-b border-[#B8860B]/15'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Emblem & Marathi Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85A17] rounded-md"
        >
          <SwamiEmblem className="h-11 w-11" variant="header" />
          <div className="flex flex-col leading-tight">
            <span
              className="text-[11px] font-semibold tracking-wide text-[#9C3D0A] whitespace-nowrap"
              style={{ fontFamily: 'var(--font-deva-serif)' }}
            >
              {SITE_CONFIG.mottoMarathi}
            </span>
            <span
              className="text-[15px] font-bold text-[#4A0E17] whitespace-nowrap sm:text-[16px]"
              style={{ fontFamily: 'var(--font-deva-serif)' }}
            >
              {SITE_CONFIG.nameMarathi}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;
            const isContact = item.href === '#contact';

            if (isContact) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="ml-1 inline-flex items-center justify-center rounded-lg bg-[#4A0E17] px-4 py-2 text-[13px] font-semibold text-[#FBF6EE] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#9C3D0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85A17] ${
                  isActive
                    ? 'text-[#4A0E17] font-semibold'
                    : 'text-[#614346] hover:text-[#9C3D0A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C85A17] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Drawer Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#B8860B]/30 bg-[#FBF6EE] text-[#4A0E17] transition-colors hover:bg-[#F4EBDD] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#B8860B]/20 bg-[#FCF9F4] lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((item) => {
              const isContact = item.href === '#contact';
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    isContact
                      ? 'mt-2 justify-center bg-[#4A0E17] text-[#FBF6EE] hover:bg-[#9C3D0A]'
                      : activeHash === item.href
                        ? 'bg-[#F4EBDD] text-[#4A0E17] font-semibold'
                        : 'text-[#614346] hover:bg-[#F4EBDD] hover:text-[#4A0E17]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
