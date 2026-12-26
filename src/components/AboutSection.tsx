import { HeartHandshake, ShieldCheck, UserCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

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

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="bg-[#F4EBDD] border-b border-[#B8860B]/20 py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#9C3D0A]">
            About Our Classes
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-[#4A0E17] sm:text-4xl">
            About Shree Swami Samarth Classes
          </h2>
          <p className="mx-auto mt-5 max-w-[65ch] text-base leading-[1.85] text-[#4C3033]">
            Shree Swami Samarth Classes, Satara, is dedicated to providing quality
            education and building strong academic foundations for students from 1st
            to 9th standard. We believe every student has unique potential. Through
            individual attention, interactive teaching methods, and personal
            guidance, we help students become confident, active, and independent
            learners.
          </p>
        </div>

        {/* Three Core Feature Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#B8860B]/30 pt-10 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-start md:items-center md:text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-[#B8860B]/30 bg-[#FCF9F4] text-[#9C3D0A]">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="font-editorial text-xl font-semibold text-[#4A0E17]">
                {title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#614346]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
