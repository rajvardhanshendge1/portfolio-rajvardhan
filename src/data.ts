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
      'Conducted 60+ retailer interviews and analyzed store-level workflows, translating operational pain points into 2 prioritized product improvements to streamline onboarding and inventory management',
      'Defined requirements for AI-powered inventory receiving by evaluating OCR and LLM-based invoice extraction, analyzing field-level accuracy across distributor formats, product quantities, packaging configurations and wholesale costs',
      'Analyzed merchant activation funnels across catalog migration, account configuration and first transaction, improving onboarding conversion by 10% and reducing time-to-value by 15%',
      'Developed merchant health dashboards using Tableau and SQL to monitor merchant onboarding, AI invoice processing failures and feature adoption, enabling proactive customer success interventions and reducing merchant churn by 12%'
    ]
  },
  {
    name: 'Rebecca Everlene Trust Company',
    role: 'Project Manager',
    dates: 'Jun 2025 – Apr 2026',
    details: [
      'Built scalable workflow systems using Monday.com and Excel, standardizing reporting and knowledge management frameworks across 14 teams (80+ contributors), improving tracking efficiency',
      'Managed delivery of an OCR pipeline that automated applicant data extraction from identity and school documents, eliminating manual entry for 70% of applicants with usable files',
      'Eliminated manual bottlenecks by implementing Slack automations for onboarding and tracking workflows, partnering with engineering and operations teams to cut manual effort by 25%'
    ]
  },  
  {
    name: 'Stratzy',
    role: 'Growth Analyst',
    dates: 'Sep 2022 – Jul 2023',
    details: [
      'Increased stock basket adoption by 15% and generated $20K in premium subscription revenue through targeted growth experiments and A/B-tested campaigns',
      'Defined product roadmap and collaborated cross-functionally to ship 2 beta demos (Stratzy Edge), incorporated usability testing and stakeholder feedback to iterate on core features and improve early adoption',
      'Created and prioritized 15+ user stories in Jira using MoSCoW after synthesizing stakeholder feedback, reducing rework by 30% and accelerating roadmap alignment across teams'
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
