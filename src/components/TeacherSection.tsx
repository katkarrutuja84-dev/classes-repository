import { Award, BookOpen, GraduationCap, Quote } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface TeacherSectionProps {
  onInspectPhoto: (src: string, title: string, subtitle: string) => void;
}

export function TeacherSection({ onInspectPhoto }: TeacherSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const { teacher } = SITE_CONFIG;

  return (
    <section
      id="teacher"
      className="bg-maroon-royal relative overflow-hidden border-b border-[#D9A73D]/25 py-16 text-[#FBF6EE] sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Teacher Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#D9A73D]/40 bg-[#2C070D]/60 p-3">
              <PhotoPlaceholder
                storageKey="teacher-portrait"
                title={teacher.name}
                subtitle="Professional photograph placeholder (M.A., B.Ed.)"
                kind="portrait"
                aspectClass="aspect-[3/4]"
                theme="maroon"
                recommendedRatio="3 : 4"
                onInspect={onInspectPhoto}
              />
            </div>
          </div>

          {/* Teacher Profile & Teaching Approach */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#EBD191]">
              Meet Our Teacher
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#FBF6EE] sm:text-4xl lg:text-[2.75rem]">
              {teacher.name}
            </h2>
            <p className="mt-2 text-base font-medium text-[#EBD191]">
              {teacher.qualification}
              <span aria-hidden="true" className="mx-2.5 text-[#D9A73D]/60">
                ·
              </span>
              {SITE_CONFIG.nameEnglish}
            </p>

            {/* Three Key Highlight Columns (subtle hairline dividers, no pill badges) */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-y border-[#D9A73D]/30 py-6 sm:grid-cols-3">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-[#EBD191]">
                  <GraduationCap className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold tracking-wide">
                    Qualification
                  </span>
                </div>
                <p className="mt-2 font-editorial text-xl font-semibold text-[#FBF6EE]">
                  {teacher.qualification}
                </p>
                <p className="mt-0.5 text-xs text-[#EBD191]/75">
                  Academic & Teaching Degree
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-[#EBD191]">
                  <Award className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold tracking-wide">
                    Experience
                  </span>
                </div>
                <p className="mt-2 font-editorial text-xl font-semibold tabular-nums text-[#FBF6EE]">
                  {teacher.experienceLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#EBD191]/75">
                  Dedicated Classroom Teaching
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-[#EBD191]">
                  <BookOpen className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold tracking-wide">
                    Specialization
                  </span>
                </div>
                <p className="mt-2 font-editorial text-xl font-semibold text-[#FBF6EE]">
                  English & History
                </p>
                <p className="mt-0.5 text-xs text-[#EBD191]/75">
                  Language & Concept Mastery
                </p>
              </div>
            </div>

            {/* Teaching Approach Statement */}
            <div className="mt-8 rounded-xl border border-[#D9A73D]/25 bg-[#2C070D]/45 p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#EBD191]">
                <Quote className="h-4 w-4 shrink-0" />
                <span className="text-xs font-semibold tracking-wider">
                  Teaching Approach
                </span>
              </div>
              <blockquote className="mt-3 font-editorial text-lg italic leading-relaxed text-[#FBF6EE] sm:text-xl">
                “{teacher.approach}”
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-lg bg-[#D9A73D] px-6 py-2.5 text-sm font-semibold text-[#2C070D] transition-colors duration-200 hover:bg-[#EBD191] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD191]"
              >
                Speak with {teacher.name}
              </a>
              <span className="text-xs text-[#EBD191]/80">
                English Specialist · History Specialist · 1st to 9th Standard
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
