import { HeartHandshake, ShieldCheck, UserCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface AboutSectionProps {
  onInspectPhoto: (src: string, title: string, subtitle: string) => void;
}

const FEATURES = [
  {
    icon: UserCheck,
    title: 'Individual Attention',
    description:
      'Every student is guided personally so strengths are nurtured and difficulties are solved patiently.',
  },
  {
    icon: ShieldCheck,
    title: 'Strong Academic Foundation',
    description:
      'Clear understanding of core concepts prepares students smoothly for higher classes and exams.',
  },
  {
    icon: HeartHandshake,
    title: 'Affordable Education',
    description:
      'Quality guidance offered at minimal, honest fees so every family in Satara feels welcomed.',
  },
];

export function AboutSection({ onInspectPhoto }: AboutSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="bg-[#F4EBDD] border-b border-[#B8860B]/20 py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Classroom Visual Frame */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <PhotoPlaceholder
              storageKey="about-classroom"
              title="Our Classroom Environment"
              subtitle="Upload an official photograph of the study space in Satara"
              kind="classroom"
              aspectClass="aspect-[4/3]"
              recommendedRatio="4 : 3"
              onInspect={onInspectPhoto}
            />
          </div>

          {/* Editorial Story & Feature Highlights */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#9C3D0A]">
              About Our Classes
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-[#4A0E17] sm:text-4xl">
              About Shree Swami Samarth Classes
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-[1.8] text-[#4C3033]">
              Shree Swami Samarth Classes, Satara, is dedicated to providing quality
              education and building strong academic foundations for students from 1st
              to 9th standard. We believe every student has unique potential. Through
              individual attention, interactive teaching methods, and personal
              guidance, we help students become confident, active, and independent
              learners.
            </p>

            {/* Three Core Feature Items (clean hairline-divided editorial list) */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#B8860B]/30 pt-7 sm:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex flex-col">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#FCF9F4] text-[#9C3D0A] border border-[#B8860B]/25">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-editorial text-lg font-semibold text-[#4A0E17]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#614346]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
