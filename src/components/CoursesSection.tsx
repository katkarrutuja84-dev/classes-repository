import { ArrowRight, Check } from 'lucide-react';
import { COURSES } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface CoursesSectionProps {
  onSelectCourse: (standard: string) => void;
}

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="courses"
      className="bg-[#FCF9F4] border-b border-[#B8860B]/20 py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#9C3D0A]">
            Courses Offered
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold text-[#4A0E17] sm:text-4xl">
            Our Academic Programs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#614346]">
            Thoughtfully paced batches from primary years through high school
            readiness, focused on understanding, regular practice, and lasting
            confidence.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {COURSES.map((course, idx) => {
            const isMiddle = idx === 1;
            return (
              <article
                key={course.id}
                className={`flex flex-col rounded-xl border p-7 transition-transform duration-200 hover:-translate-y-1 ${
                  isMiddle
                    ? 'border-[#C85A17]/45 bg-[#FBF4E8]'
                    : 'border-[#B8860B]/25 bg-[#FBF6EE]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#B8860B]/25 pb-4">
                  <span className="font-editorial text-sm font-semibold tabular-nums text-[#9C3D0A]">
                    Program {course.number}
                  </span>
                  <span className="text-xs font-medium text-[#614346]">
                    {course.stage}
                  </span>
                </div>

                <h3 className="mt-5 font-editorial text-2xl font-bold text-[#4A0E17]">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4C3033]">
                  {course.summary}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#4C3033]">
                  {course.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A17]"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <div className="border-t border-[#B8860B]/25 pt-4">
                    <p className="text-xs font-semibold leading-relaxed text-[#9C3D0A]">
                      {course.feeNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.defaultStandard)}
                    className={`mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17] ${
                      isMiddle
                        ? 'bg-[#4A0E17] text-[#FBF6EE] hover:bg-[#9C3D0A]'
                        : 'border border-[#4A0E17]/30 bg-[#FCF9F4] text-[#4A0E17] hover:bg-[#4A0E17] hover:text-[#FBF6EE]'
                    }`}
                  >
                    <span>Enquire for This Batch</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
