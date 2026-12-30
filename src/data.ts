export interface WorkEntry {
  name: string
  role: string
  dates: string
  details: string[]
}

// Titles and dates follow the supplied portfolio mockup.
// Detail copy is based on your previous resume, and can be edited here.
export const work: WorkEntry[] = [
  {
    name: 'Compro',
    role: 'Associate Product Manager',
    dates: 'May 2026 – Dec 2026',
    details: [
      'Conducted retailer interviews to understand checkout, procurement and inventory workflows, translating recurring pain points into product requirements.',
      'Defined requirements for OCR and LLM-powered invoice ingestion, product matching and inventory receiving.',
      'Worked with design and engineering to prototype and validate in-store checkout workflows.'
    ]
  },
  {
    name: 'Rebecca Everlene Trust Company',
    role: 'Project Manager',
    dates: 'Jun 2025 – Apr 2026',
    details: [
      'Standardized reporting and knowledge management workflows across cross-functional teams.',
      'Translated stakeholder requests into prioritized requirements and coordinated an OCR-based applicant intake pipeline.',
      'Supported onboarding, tracking and workflow automation to reduce manual work.'
    ]
  },
  {
    name: 'Stratzy',
    role: 'Growth Analyst',
    dates: 'Sep 2022 – Jul 2023',
    details: [
      'Analyzed user behavior and stakeholder feedback to identify product and growth opportunities.',
      'Supported roadmap prioritization, usability testing and iteration of investment experiences.',
      'Contributed to growth experiments and premium subscription initiatives.'
    ]
  }
]

export const messages = [
  { file: 'marta.webp', alt: 'Marta, 8:32 AM: rv man…' },
  { file: 'shane.webp', alt: 'Shane & Andry, 11:58 AM: yo rv what you upto this weekend?' },
  { file: 'aditya.webp', alt: 'Aditya Patil, 9:00 AM: rv you wanna hangout tomorrow with me and raj' },
  { file: 'daisy.webp', alt: 'Daisy, 9:20 AM: rv can you call me ASAP' },
  { file: 'chafik.webp', alt: 'chafik, 9:36 AM: yo rv' },
  { file: 'john.webp', alt: 'John, 6:35 PM: Oh my god!!! rv' }
]

export const profile = {
  linkedin: 'https://www.linkedin.com/in/rajvardhanshendge/',
  resume: '/resume.pdf'
}
