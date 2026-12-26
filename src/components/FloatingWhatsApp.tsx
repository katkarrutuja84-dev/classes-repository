import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-13 items-center gap-2.5 rounded-full bg-[#1E6B42] px-4 text-sm font-semibold text-white shadow-lg shadow-[#2C070D]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#165232] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B42] sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
