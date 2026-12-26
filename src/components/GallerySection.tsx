import { GALLERY_SLOTS } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface GallerySectionProps {
  onInspectPhoto: (src: string, title: string, subtitle: string) => void;
}

export function GallerySection({ onInspectPhoto }: GallerySectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="gallery"
      className="bg-[#FBF7F0] border-b border-[#B8860B]/20 py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9C3D0A]">
              Photo Gallery
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#4A0E17] sm:text-4xl">
              Glimpses of Our Learning Space
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#614346]">
              Dedicated frames reserved for genuine photographs of our
              classroom, teaching activities, students learning, and educational
              environment.
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#8C6423] md:text-right">
            Click “Preview Photo” inside any frame to test how your real
            institute photographs will appear.
          </p>
        </div>

        {/* Balanced 2x2 Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {GALLERY_SLOTS.map((slot) => (
            <div key={slot.id} className={slot.spanClass}>
              <PhotoPlaceholder
                storageKey={slot.id}
                title={slot.title}
                subtitle={slot.subtitle}
                kind={slot.iconKey}
                aspectClass={slot.aspectClass}
                recommendedRatio="4 : 3"
                className="h-full"
                onInspect={onInspectPhoto}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
