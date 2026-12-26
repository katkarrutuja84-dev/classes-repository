import { Award, BookOpen, GraduationCap, Quote } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function TeacherSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const { teacher } = SITE_CONFIG;

  return (
    <section
      id="teacher"
      className="bg-maroon-royal relative overflow-hidden border-b border-[#D9A73D]/25 py-16 text-[#FBF6EE] sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section relative mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#EBD191]">
            Meet Our Teacher
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold text-[#FBF6EE] sm:text-4xl lg:text-[2.85rem]">
            {teacher.name}
          </h2>
          <p className="mt-2 text-base font-medium text-[#EBD191]">
            {teacher.qualification}
            <span aria-hidden="true" className="mx-2.5 text-[#D9A73D]/60">
              ·
            </span>
            {SITE_CONFIG.nameEnglish}
          </p>
        </div>

        {/* Three Key Credential Columns */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#D9A73D]/30 py-8 sm:grid-cols-3 sm:text-center">
          <div className="flex flex-col sm:items-center">
            <div className="flex items-center gap-2 text-[#EBD191]">
              <GraduationCap className="h-4 w-4 shrink-0" />
              <span className="text-xs font-semibold tracking-wide">
                Qualification
              </span>
            </div>
            <p className="mt-2 font-editorial text-2xl font-semibold text-[#FBF6EE]">
              {teacher.qualification}
            </p>
            <p className="mt-1 text-xs text-[#EBD191]/75">
              Academic & Teaching Degree
            </p>
          </div>

          <div className="flex flex-col sm:items-center">
            <div className="flex items-center gap-2 text-[#EBD191]">
              <Award className="h-4 w-4 shrink-0" />
              <span className="text-xs font-semibold tracking-wide">
                Experience
              </span>
            </div>
            <p className="mt-2 font-editorial text-2xl font-semibold tabular-nums text-[#FBF6EE]">
              {teacher.experienceLabel}
            </p>
            <p className="mt-1 text-xs text-[#EBD191]/75">
              Dedicated Classroom Teaching
            </p>
          </div>

          <div className="flex flex-col sm:items-center">
            <div className="flex items-center gap-2 text-[#EBD191]">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span className="text-xs font-semibold tracking-wide">
                Specialization
              </span>
            </div>
            <p className="mt-2 font-editorial text-2xl font-semibold text-[#FBF6EE]">
              English & History
            </p>
            <p className="mt-1 text-xs text-[#EBD191]/75">
              Language & Concept Mastery
            </p>
          </div>
        </div>

        {/* Teaching Approach Statement */}
        <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-[#D9A73D]/25 bg-[#2C070D]/45 p-7 text-center sm:p-9">
          <div className="flex items-center justify-center gap-2 text-[#EBD191]">
            <Quote className="h-4 w-4 shrink-0" />
            <span className="text-xs font-semibold tracking-wider">
              Teaching Approach
            </span>
          </div>
          <blockquote className="mt-3 font-editorial text-lg italic leading-relaxed text-[#FBF6EE] sm:text-xl">
            “{teacher.approach}”
          </blockquote>
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-lg bg-[#D9A73D] px-7 py-2.5 text-sm font-semibold text-[#2C070D] transition-colors duration-200 hover:bg-[#EBD191] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD191]"
          >
            Enquire About Admissions
          </a>
          <span className="text-xs text-[#EBD191]/80">
            English Specialist · History Specialist · 1st to 9th Standard
          </span>
        </div>
      </div>
    </section>
  );
}
