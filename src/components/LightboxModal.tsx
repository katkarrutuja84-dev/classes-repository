import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  image: { src: string; title: string; subtitle: string } | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C0508]/90 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#D9A73D]/40 bg-[#2C070D]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#2C070D]/80 text-[#FBF6EE] transition-colors hover:bg-[#C85A17]"
        >
          <X className="h-5 w-5" />
        </button>

        <img
          src={image.src}
          alt={image.title}
          className="max-h-[75vh] w-full object-contain bg-[#1C0508]"
          referrerPolicy="no-referrer"
        />

        <div className="border-t border-[#D9A73D]/25 px-6 py-4">
          <h3 className="font-editorial text-lg font-semibold text-[#FBF6EE]">
            {image.title}
          </h3>
          <p className="mt-0.5 text-sm text-[#EBD191]/85">{image.subtitle}</p>
        </div>
      </div>
    </div>
  );
}
