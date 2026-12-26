import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  UserRound,
} from 'lucide-react';
import {
  SITE_CONFIG,
  STANDARDS_LIST,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  selectedStandard: string;
}

interface FormState {
  name: string;
  standard: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  standard?: string;
  phone?: string;
}

export function ContactSection({ selectedStandard }: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState<FormState>({
    name: '',
    standard: selectedStandard || '5th Standard',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedStandard) {
      setForm((prev) => ({ ...prev, standard: selectedStandard }));
      setSubmittedData(null);
    }
  }, [selectedStandard]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter the student or parent name.';
    }
    if (!form.standard) {
      next.standard = 'Please select the student’s standard.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a valid 10-digit parent phone number.';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      name: '',
      standard: selectedStandard || '5th Standard',
      phone: '',
      message: '',
    });
    setErrors({});
  };

  const whatsappSummaryMessage = submittedData
    ? `Namaste Mrs. Anita Katkar, I would like to enquire about admission at Shree Swami Samarth Classes, Satara.\nName: ${submittedData.name}\nStandard: ${submittedData.standard}\nParent's Phone: ${submittedData.phone}${
        submittedData.message.trim() ? `\nMessage: ${submittedData.message.trim()}` : ''
      }`
    : SITE_CONFIG.contact.whatsappDefaultMessage;

  return (
    <section
      id="contact"
      className="bg-[#F4EBDD] border-b border-[#B8860B]/20 py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#9C3D0A]">
            Contact Us
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold text-[#4A0E17] sm:text-4xl">
            Get in Touch for Admissions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#614346]">
            Reach out to discuss batch timings, personal guidance needs, and
            affordable fee details with {SITE_CONFIG.teacher.name}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Contact Details & Map Placeholder */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-[#B8860B]/25 bg-[#FCF9F4] p-6 sm:p-7">
              <h3
                className="text-xl font-bold text-[#4A0E17]"
                style={{ fontFamily: 'var(--font-deva-serif)' }}
              >
                {SITE_CONFIG.nameShortMarathi}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[#9C3D0A]">
                {SITE_CONFIG.nameEnglish}
              </p>

              <dl className="mt-6 space-y-5 border-t border-[#B8860B]/20 pt-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <UserRound className="mt-0.5 h-5 w-5 shrink-0 text-[#9C3D0A]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#614346]">
                      Teacher
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#4A0E17]">
                      {SITE_CONFIG.teacher.name} ({SITE_CONFIG.teacher.qualification})
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9C3D0A]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#614346]">
                      Address
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[#4C3033]">
                      {SITE_CONFIG.contact.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9C3D0A]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#614346]">
                      Phone Number
                    </dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-[#4A0E17]">
                      {SITE_CONFIG.contact.phoneHref ? (
                        <a
                          href={SITE_CONFIG.contact.phoneHref}
                          className="hover:text-[#9C3D0A] underline-offset-4 hover:underline"
                        >
                          {SITE_CONFIG.contact.phoneDisplay}
                        </a>
                      ) : (
                        <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1E6B42] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#165232] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B42]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
              {SITE_CONFIG.contact.whatsappIsPlaceholder && (
                <p className="mt-2 text-center text-[11px] text-[#8C6423]">
                  Placeholder WhatsApp number configured — update in site config
                </p>
              )}
            </div>

            {/* Google Maps Location Placeholder */}
            <div className="overflow-hidden rounded-xl border border-[#B8860B]/30 bg-[#FCF9F4]">
              {SITE_CONFIG.contact.googleMapsEmbedSrc ? (
                <iframe
                  src={SITE_CONFIG.contact.googleMapsEmbedSrc}
                  title="Shree Swami Samarth Classes, Satara Location Map"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="paper-frame-surface flex flex-col items-center justify-center px-6 py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8860B]/35 bg-[#FCF9F4] text-[#9C3D0A]">
                    <MapPin className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h4 className="mt-3 font-editorial text-lg font-semibold text-[#4A0E17]">
                    Google Maps Location
                  </h4>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#614346]">
                    {SITE_CONFIG.contact.addressSingleLine}
                  </p>
                  <a
                    href={SITE_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#9C3D0A]/40 bg-[#FCF9F4] px-4 py-2 text-xs font-semibold text-[#4A0E17] transition-colors hover:bg-[#4A0E17] hover:text-[#FBF6EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Working Admission Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-[#B8860B]/25 bg-[#FCF9F4] p-6 sm:p-8 lg:p-10">
              {submittedData ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1E6B42]/12 text-[#1E6B42]">
                    <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl font-bold text-[#4A0E17]">
                    Enquiry Ready to Send
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4C3033]">
                    Thank you, <strong className="text-[#4A0E17]">{submittedData.name}</strong>. We have prepared your enquiry for{' '}
                    <strong className="text-[#4A0E17]">{submittedData.standard}</strong>. Send it directly on WhatsApp or call us to discuss fee details and batch timings.
                  </p>

                  <div className="mt-6 w-full max-w-md rounded-lg border border-[#B8860B]/25 bg-[#FBF6EE] p-4 text-left text-sm text-[#4C3033]">
                    <p>
                      <span className="font-semibold text-[#4A0E17]">Name:</span>{' '}
                      {submittedData.name}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold text-[#4A0E17]">Standard:</span>{' '}
                      {submittedData.standard}
                    </p>
                    <p className="mt-1 tabular-nums">
                      <span className="font-semibold text-[#4A0E17]">Phone:</span>{' '}
                      {submittedData.phone}
                    </p>
                    {submittedData.message.trim() && (
                      <p className="mt-1">
                        <span className="font-semibold text-[#4A0E17]">Message:</span>{' '}
                        {submittedData.message.trim()}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(whatsappSummaryMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1E6B42] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#165232]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#B8860B]/40 bg-[#FCF9F4] px-6 py-2.5 text-sm font-semibold text-[#4A0E17] transition-colors hover:bg-[#F4EBDD]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-editorial text-2xl font-bold text-[#4A0E17]">
                    Admission Enquiry Form
                  </h3>
                  <p className="mt-1.5 text-sm text-[#614346]">
                    Share your child’s details below and we will be happy to guide you.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-[#4A0E17]"
                      >
                        Name <span className="text-[#C85A17]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Student or parent’s full name"
                        className={`mt-1.5 min-h-[46px] w-full rounded-lg border bg-[#FBF6EE] px-4 py-2.5 text-sm text-[#2B1416] placeholder:text-[#8A6D70] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-600 focus:ring-red-200'
                            : 'border-[#B8860B]/35 focus:border-[#9C3D0A] focus:ring-[#C85A17]/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-standard"
                          className="block text-sm font-semibold text-[#4A0E17]"
                        >
                          Student’s Standard <span className="text-[#C85A17]">*</span>
                        </label>
                        <select
                          id="enquiry-standard"
                          required
                          value={form.standard}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, standard: e.target.value }))
                          }
                          className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#B8860B]/35 bg-[#FBF6EE] px-4 py-2.5 text-sm text-[#2B1416] transition-colors focus:border-[#9C3D0A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C85A17]/20"
                        >
                          {STANDARDS_LIST.map((std) => (
                            <option key={std} value={std}>
                              {std}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-semibold text-[#4A0E17]"
                        >
                          Parent’s Phone Number <span className="text-[#C85A17]">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          inputMode="tel"
                          required
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder="10-digit mobile number"
                          className={`mt-1.5 min-h-[46px] w-full rounded-lg border bg-[#FBF6EE] px-4 py-2.5 text-sm tabular-nums text-[#2B1416] placeholder:text-[#8A6D70] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-red-600 focus:ring-red-200'
                              : 'border-[#B8860B]/35 focus:border-[#9C3D0A] focus:ring-[#C85A17]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-sm font-semibold text-[#4A0E17]"
                      >
                        Message <span className="text-xs font-normal text-[#614346]">(Optional)</span>
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Ask about batch timings, subjects, or fee details..."
                        className="mt-1.5 w-full resize-y rounded-lg border border-[#B8860B]/35 bg-[#FBF6EE] px-4 py-3 text-sm text-[#2B1416] placeholder:text-[#8A6D70] transition-colors focus:border-[#9C3D0A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C85A17]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#4A0E17] px-7 py-3 text-sm font-semibold text-[#FBF6EE] transition-colors duration-200 hover:bg-[#9C3D0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17] sm:w-auto"
                    >
                      <Send className="h-4 w-4 shrink-0" />
                      <span>Submit Enquiry</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
