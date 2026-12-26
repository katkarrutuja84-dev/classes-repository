import {
  Award,
  BookOpen,
  HeartHandshake,
  Layers,
  Sparkles,
  Sun,
  UserCheck,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

function renderStrengthIcon(iconKey: WhyChooseUsItem['iconKey']) {
  const cls = 'h-5 w-5 text-[#9C3D0A]';
  switch (iconKey) {
    case 'award':
      return <Award className={cls} strokeWidth={1.75} />;
    case 'user-check':
      return <UserCheck className={cls} strokeWidth={1.75} />;
    case 'users':
      return <Users className={cls} strokeWidth={1.75} />;
    case 'book-open':
      return <BookOpen className={cls} strokeWidth={1.75} />;
    case 'heart-handshake':
      return <HeartHandshake className={cls} strokeWidth={1.75} />;
    case 'sun':
      return <Sun className={cls} strokeWidth={1.75} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} />;
  }
}

export function WhyChooseUsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="why-choose-us"
      className="bg-[#F6EDE0] border-b border-[#B8860B]/20 py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#9C3D0A]">
            Why Parents Trust Us
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold text-[#4A0E17] sm:text-4xl">
            Why Choose Shree Swami Samarth Classes?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#614346]">
            Eight thoughtful commitments that make every student feel seen,
            encouraged, and academically confident.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="group flex flex-col rounded-xl border border-[#B8860B]/25 bg-[#FCF9F4] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#C85A17]/45"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4EBDD] transition-colors duration-200 group-hover:bg-[#C85A17]/15">
                  {renderStrengthIcon(item.iconKey)}
                </div>
                <span className="font-editorial text-sm font-semibold tabular-nums text-[#B8860B]">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-4 font-editorial text-lg font-semibold leading-snug text-[#4A0E17]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#614346]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
