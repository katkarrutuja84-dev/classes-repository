/**
 * Central configuration file for Shree Swami Samarth Classes, Satara.
 * Update the contact placeholders below with official phone, WhatsApp,
 * email, and Google Maps embed URL before publishing.
 */

export const SITE_CONFIG = {
  mottoMarathi: '॥ श्री स्वामी समर्थ ॥',
  nameMarathi: 'श्री स्वामी समर्थ क्लासेस, सातारा',
  nameShortMarathi: 'श्री स्वामी समर्थ क्लासेस',
  nameEnglish: 'Shree Swami Samarth Classes, Satara',
  taglineMarathi: 'शिक्षणाचा विश्वास, यशाची नवी दिशा!',
  taglineEnglish: 'Building Strong Foundations for a Brighter Future.',

  teacher: {
    name: 'Mrs. Anita Katkar',
    qualification: 'M.A., B.Ed.',
    specializations: ['English Specialist', 'History Specialist'],
    experienceYears: 16,
    experienceLabel: '16 Years',
    approach:
      'One-to-one teaching and individual attention make students active, confident, and enthusiastic learners. Every student receives personal guidance according to their learning needs.',
  },

  // Official contact details for calls and WhatsApp enquiries.
  contact: {
    phoneDisplay: '+91 70205 06413',
    phoneHref: 'tel:+917020506413',
    whatsappNumber: '917020506413',
    whatsappIsPlaceholder: false,
    whatsappDefaultMessage:
      'Namaste Mrs. Anita Katkar, I would like to enquire about admission and fee details at Shree Swami Samarth Classes, Satara.',
    emailPlaceholder: 'Contact via Phone or WhatsApp',
    addressLines: [
      'Plot No. 26,',
      'Govardhan Colony,',
      'Divyanagari,',
      'Satara, Maharashtra.',
    ],
    addressSingleLine:
      'Plot No. 26, Govardhan Colony, Divyanagari, Satara, Maharashtra.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Govardhan+Colony+Divyanagari+Satara+Maharashtra',
    // Optional: Paste a real Google Maps iframe embed src here to display the live map directly.
    googleMapsEmbedSrc: '',
  },

  // Official Shri Swami Samarth-inspired institute logo emblem.
  officialLogoUrl: '/src/assets/images/swami_samarth_logo_1798276079706.jpg',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? SITE_CONFIG.contact.whatsappDefaultMessage,
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${message}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Teacher', href: '#teacher' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export interface CourseProgram {
  id: string;
  number: string;
  title: string;
  stage: string;
  defaultStandard: string;
  summary: string;
  highlights: string[];
  feeNote: string;
}

export const COURSES: CourseProgram[] = [
  {
    id: 'primary',
    number: '01',
    title: '1st to 4th Standard',
    stage: 'Primary Foundation',
    defaultStandard: '1st Standard',
    summary:
      'Gentle, joyful, and structured learning that builds reading fluency, number sense, handwriting, and everyday classroom confidence from the very beginning.',
    highlights: [
      'Concept-based learning',
      'Regular practice',
      'Personal guidance',
      'Interactive teaching',
      'Academic development',
    ],
    feeNote: 'Affordable and Minimal Fees – Contact Us for Details.',
  },
  {
    id: 'upper-primary',
    number: '02',
    title: '5th to 7th Standard',
    stage: 'Core Concept Building',
    defaultStandard: '5th Standard',
    summary:
      'Thoughtful subject strengthening with special care for English comprehension, grammar, History understanding, and independent study habits.',
    highlights: [
      'Concept-based learning',
      'Regular practice',
      'Personal guidance',
      'Interactive teaching',
      'Academic development',
    ],
    feeNote: 'Affordable and Minimal Fees – Contact Us for Details.',
  },
  {
    id: 'high-school',
    number: '03',
    title: '8th to 9th Standard',
    stage: 'High School Readiness',
    defaultStandard: '8th Standard',
    summary:
      'Focused academic preparation, writing clarity, and structured revision designed to make students self-assured learners ready for senior board years.',
    highlights: [
      'Concept-based learning',
      'Regular practice',
      'Personal guidance',
      'Interactive teaching',
      'Academic development',
    ],
    feeNote: 'Affordable and Minimal Fees – Contact Us for Details.',
  },
];

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'award'
    | 'user-check'
    | 'users'
    | 'book-open'
    | 'heart-handshake'
    | 'sun'
    | 'sparkles'
    | 'layers';
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: '16 Years of Teaching Experience',
    description:
      'Decades of classroom insight helping students grasp concepts clearly and calmly.',
    iconKey: 'award',
  },
  {
    number: '02',
    title: 'Personal Attention to Every Student',
    description:
      'Every child is observed closely so no doubt goes unanswered and no learner falls behind.',
    iconKey: 'user-check',
  },
  {
    number: '03',
    title: 'One-to-One Teaching Approach',
    description:
      'Individual guidance paced thoughtfully around each student’s comfort and learning rhythm.',
    iconKey: 'users',
  },
  {
    number: '04',
    title: 'English and History Specialization',
    description:
      'Deep subject mastery led by Mrs. Anita Katkar (M.A., B.Ed.) for strong language and writing skills.',
    iconKey: 'book-open',
  },
  {
    number: '05',
    title: 'Affordable and Minimal Fees',
    description:
      'Honest, family-friendly education kept accessible without compromising teaching care.',
    iconKey: 'heart-handshake',
  },
  {
    number: '06',
    title: 'Friendly and Supportive Learning Environment',
    description:
      'A calm, respectful, and encouraging space where students genuinely enjoy coming to learn.',
    iconKey: 'sun',
  },
  {
    number: '07',
    title: 'Focus on Student Confidence and Active Participation',
    description:
      'Encouraging students to ask questions, speak freely, and think independently every day.',
    iconKey: 'sparkles',
  },
  {
    number: '08',
    title: 'Strong Academic Foundation',
    description:
      'Building lasting fundamentals in understanding and expression rather than rote memorization.',
    iconKey: 'layers',
  },
];

export interface QuoteItem {
  text: string;
  language: 'en' | 'mr';
  label: string;
}

export const INSPIRATIONAL_QUOTES: QuoteItem[] = [
  {
    text: 'Education is the most powerful weapon which you can use to change the world.',
    language: 'en',
    label: 'On the Purpose of Learning',
  },
  {
    text: 'Every child is unique. Every child can learn.',
    language: 'en',
    label: 'Our Guiding Belief',
  },
  {
    text: 'Small steps every day lead to big achievements.',
    language: 'en',
    label: 'Daily Consistency',
  },
  {
    text: 'शिक्षण हेच यशाचे खरे साधन आहे.',
    language: 'mr',
    label: 'यशाची गुरुकिल्ली',
  },
  {
    text: 'विद्यार्थ्यांच्या स्वप्नांना योग्य दिशा देणे हेच आमचे ध्येय आहे.',
    language: 'mr',
    label: 'आमचे ध्येय',
  },
];

export interface GallerySlot {
  id: string;
  title: string;
  subtitle: string;
  aspectClass: string;
  spanClass: string;
  iconKey: 'portrait' | 'classroom' | 'teaching' | 'students' | 'environment';
}

export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'gallery-classroom',
    title: 'Classroom',
    subtitle: 'Clean, focused learning space in Govardhan Colony, Satara',
    aspectClass: 'aspect-[4/3]',
    spanClass: '',
    iconKey: 'classroom',
  },
  {
    id: 'gallery-teaching',
    title: 'Teaching Activities',
    subtitle: 'One-to-one explanation and interactive practice sessions',
    aspectClass: 'aspect-[4/3]',
    spanClass: '',
    iconKey: 'teaching',
  },
  {
    id: 'gallery-students',
    title: 'Students Learning',
    subtitle: 'Encouraging curiosity, participation, and confidence',
    aspectClass: 'aspect-[4/3]',
    spanClass: '',
    iconKey: 'students',
  },
  {
    id: 'gallery-environment',
    title: 'Educational Environment',
    subtitle: 'Calm, welcoming academic atmosphere for 1st to 9th std.',
    aspectClass: 'aspect-[4/3]',
    spanClass: '',
    iconKey: 'environment',
  },
];

export const STANDARDS_LIST = [
  '1st Standard',
  '2nd Standard',
  '3rd Standard',
  '4th Standard',
  '5th Standard',
  '6th Standard',
  '7th Standard',
  '8th Standard',
  '9th Standard',
];
