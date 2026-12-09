export type WorkCategory = 'Full-Stack' | 'Backend' | 'Product';
export type WorkFilter = 'all' | WorkCategory;

export interface CapabilityItem {
  icon: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  period: string;
  isCurrent?: boolean;
  organization: string;
  role: string;
  description: string;
}

export interface ProjectStat {
  value: string;
  label: string;
  isNumeric?: boolean;
}

export interface ProjectGalleryItem {
  imageUrl: string;
  alt: string;
  title: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  category: WorkCategory;
  featuredOnHome: boolean;
  homeBadge: string;
  worksBadge: string;
  highlightBadge: boolean;
  organization: string;
  title: string;
  homeSummary: string;
  worksSummary: string;
  timelineShort: string;
  techShort: string;
  coverImage?: string;
  coverAlt?: string;
  subtitle: string;
  stats: [ProjectStat, ProjectStat, ProjectStat];
  specClientLabel: string;
  specClientValue: string;
  specStackLabel: string;
  specStackValue: string;
  specTimelineValue: string;
  brief: string;
  outcome: string;
  highlights: string[];
  galleryTitle?: string;
  gallerySubtitle?: string;
  gallery?: ProjectGalleryItem[];
}

export interface CollaborationOption {
  icon: string;
  title: string;
  description: string;
}

export const PROFILE = {
  brandName: 'Jibrilian',
  fullName: 'Jibrilian Wulsa Ariswanto',
  roleHeadline: "Hi, I'm Jibrilian Wulsa Ariswanto. Backend & Full-Stack Developer.",
  heroSummary:
    'Software Engineering student at Universitas Gadjah Mada building secure, high-performance web applications with Laravel, Livewire, and PostgreSQL—with a strong focus on cybersecurity.',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrChMQ09ZbQ7qJztI1ikYL3Mq5_yopjzhJEsAdDEA2HheasCTjaLNepKuCDJh2wbNHZelmd6T0TYst9td5wIFpKWa-hMJDGcMFIagzIDcpsGVL3iZA-IUKTsvjOXnulm9ejb2HgQZcWSr3uqXylIXvN2SQZmf-xT2iKL-dCuVt6KBGRKCHX9Ke77qJbRXZ2iQ6NlLX8UnfVc8mYeXzKD-fz0nrVQIiU_QJDs7yoXgLH7_ZMFfYCHrfiZuKU',
  portraitAlt: 'Portrait of Jibrilian Wulsa Ariswanto smiling',
  email: 'jibrilianwa@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/jibrilianwulsa',
  linkedinHandle: 'linkedin.com/in/jibrilianwulsa',
  location: 'Yogyakarta, Indonesia',
  locationWithRemote: 'Yogyakarta, Indonesia (Open to Remote)',
  educationLine: 'Universitas Gadjah Mada (TRPL)',
  availabilityLine: 'Open to Remote & On-site',
} as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    icon: 'code',
    title: 'Backend & Full-Stack',
    description:
      'I build production-ready web apps with PHP, Laravel, Livewire, JavaScript, and Alpine.js, from database schema to deployment.',
  },
  {
    icon: 'security',
    title: 'Security & Architecture',
    description:
      'I design Role-Based Access Control (RBAC), audit logging, and REST APIs backed by PostgreSQL and MySQL.',
  },
  {
    icon: 'dashboard',
    title: 'Product & UI Execution',
    description:
      'I translate Software Requirements Specifications (SRS) into responsive Tailwind CSS interfaces, interactive JavaScript components, and real-time dashboards.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'Dec 2025 – Present',
    isCurrent: true,
    organization: 'PT Khansa Madina Jaya',
    role: 'Junior Software Developer',
    description:
      'Building and maintaining production full-stack client web applications using Laravel and Livewire (TALL stack), from requirements analysis to deployment.',
  },
  {
    period: 'Feb – May 2025',
    organization: 'GDG on Campus UGM',
    role: 'Back End Developer',
    description:
      'Built the PHP & Laravel backend infrastructure and technical documentation for MeLi, an educational social media platform.',
  },
  {
    period: 'Apr – Sep 2023',
    organization: 'PT Era Solusi Data',
    role: 'Project Manager Intern',
    description:
      'Led cross-functional software execution, authored Software Requirements Specifications (SRS), process diagrams, and UI/UX mockups.',
  },
  {
    period: 'Aug 2024 – Present',
    organization: 'Yogyakarta, Indonesia',
    role: 'Universitas Gadjah Mada (UGM)',
    description:
      'Vocational School — Software Engineering Technology (TRPL). Focus on web engineering, databases, and cybersecurity.',
  },
];

export const WORK_FILTERS: { value: WorkFilter; label: string }[] = [
  { value: 'all', label: 'All Works' },
  { value: 'Full-Stack', label: 'Full-Stack (TALL)' },
  { value: 'Backend', label: 'Backend & API' },
  { value: 'Product', label: 'Product & UI' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    slug: 'eduportal',
    category: 'Full-Stack',
    featuredOnHome: true,
    homeBadge: 'TALL Stack',
    worksBadge: 'Full-Stack',
    highlightBadge: true,
    organization: 'PT Khansa Madina Jaya',
    title: 'EduPortal — School Management System',
    homeSummary:
      'End-to-end school platform with student & tuition (SPP) CRUD, Role-Based Access Control (RBAC), and real-time analytics.',
    worksSummary:
      'End-to-end school platform with RBAC, SPP tuition tracking, and real-time analytics using Laravel, Livewire 3, Alpine.js & PostgreSQL.',
    timelineShort: 'Mar – Jul 2026',
    techShort: 'Laravel · Livewire 3 · PostgreSQL',
    coverImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDUHIh-foUMucacsXSRoiX03-oyOGqcAHxpbZ-qRj6whjG8txB3DGjmuZ7OXM4wZ1a_j_dsDBnhMDvYnk1B7c8iKzv1ur1rRb0XT5wRaaN1yXy1vCosY2odIruIM9Y9hiQ_RmIxGTm-0Xt-SCNnID53x26-ZIT22iwlGApW-YxZ5lbaQTnhQrpDGiiyhb_L0EFP7777PJuGys57AT25HPyR2o3oC3qKs9bUtmpSt3gXbeiwGUuz4tn41A',
    coverAlt: 'EduPortal School Management System principal dashboard',
    subtitle: 'Full-Stack TALL Application & RBAC Architecture',
    stats: [
      { value: '5', label: 'Months', isNumeric: true },
      { value: 'TALL', label: 'Stack' },
      { value: 'RBAC', label: 'Security' },
    ],
    specClientLabel: 'Client',
    specClientValue: 'PT Khansa Madina Jaya',
    specStackLabel: 'Tech Stack',
    specStackValue: 'Laravel, Livewire 3, Alpine.js, Tailwind CSS, PostgreSQL',
    specTimelineValue: 'March — July 2026',
    brief:
      'PT Khansa Madina Jaya needed an end-to-end school management platform capable of handling sensitive student, teacher, class, and tuition (SPP) records with strict permission boundaries and real-time administrative visibility.',
    outcome:
      'I built the application from requirements analysis to deployment on the TALL stack, implementing Role-Based Access Control (RBAC), full CRUD administrative modules, and a reactive principal dashboard with multi-level filtering.',
    highlights: [
      'Role-Based Access Control (RBAC) restricting navigation, views, and actions',
      'Full CRUD modules for student, teacher, class, and SPP tuition tracking',
      'Real-time reactive statistics dashboard with adaptive sidebar navigation',
    ],
    galleryTitle: 'Inside the System',
    gallerySubtitle:
      'Key academic and administrative modules built for teachers, staff, and school principals.',
    gallery: [
      {
        imageUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrDrfJesR1ND_LMBOHwN4Ry0DzKVvhYoCmYBRe-ViLItGstoBRCigFWeTAx_7UAjPIDy0uPgT_eP8Et05qL7fmIXWEnAXVZtrhdjPC2mPxjjG5-2S366917gyLzLBdD9JNqBpJNaCRl0IJsNsVrmUt5FYQ3ZV0sl0X-1l6ULgMS6czqWhsOat0W2L8ls6P_ouLgZHn4b90gpp2JDY6CZmALd-9lZZkhYdrA5a-yy8SFqgxwDqrkhf8-CaFU',
        alt: 'EduPortal Student Grading and Assessment module with PDF and Excel export',
        title: 'Student Grading & Reports',
        caption:
          'Multi-filter assessment tracking with input progress bars and one-click PDF and Excel exports.',
      },
      {
        imageUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrCdP4hxAMMMsQ_c-j_7MqQ2jY0ZaVP0vhE_JJTzrOEhAmlh99k-PnwuBlvCQS5RiF739prsd5v6b8HUiIPxLMzJCKWen84PY7y-D8DSMHzuXuLsWhoYyyOHHVyxN9aZKOemcZEAZlNNiKJ1znpSdkR3HdmSIb9VkHjoF1IO9wAScx7UpAMSIg2oaw6mfkBtqpPq_MnfD9qiCnk0fRl2cGrZtK5tG8rtHtGFtyx-Blifg2xBm7UvOrsMDSo',
        alt: 'EduPortal Class Schedule Detail view with day-by-day tabs',
        title: 'Class Schedule Management',
        caption:
          'Day-by-day timetable builder linking classes, homeroom rooms, subjects, and teachers.',
      },
      {
        imageUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrCIGJz-z6V6faAYad7wIvB7RzshJ8HHLNl5bLqOvdsNbFRuUkeRFi5JkhtcZtk2ZB9clVMjwlrZ4tI1HyFEcsDOYodBoVUPR3Z0k5WVB38G7sL3LFjTs4kt-Fmp_lpAVcdN0pcoDsrUmHLPBR8qA6bhW3CBzblMB1f6lSDHMnV182QnAlW6grHx71SP1cBiRLA2rhhUIsUnBlMCsZBP0V-oqnYtvWMztc6iifHDBje1oPSMZEiXH5MjUmU',
        alt: 'EduPortal Student Profile and Guardian Records screen',
        title: 'Student & Guardian Records',
        caption:
          'Centralized student profiles with guardian contacts and academic history tracking.',
      },
    ],
  },
  {
    slug: 'gold-pos',
    category: 'Full-Stack',
    featuredOnHome: true,
    homeBadge: 'POS & Inventory',
    worksBadge: 'Full-Stack',
    highlightBadge: false,
    organization: 'PT Khansa Madina Jaya',
    title: 'Gold POS System',
    homeSummary:
      'Point-of-sale and inventory system featuring live buy/sell gold pricing, audit logs, expense tracking, and DomPDF reports.',
    worksSummary:
      'Retail POS and inventory system with daily gold pricing, audit log integration, expense tracking, and DomPDF reporting.',
    timelineShort: 'Dec 2025 – Feb 2026',
    techShort: 'Laravel · Blade · MySQL',
    coverImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDIkORF09UZO2emPvya8f3SiX3wiHTRvRqqlrTfVF1HC59Lx0ZUuGjdslGiNh0qqxXpz0gyAXfw_9C7mODGPNZLhzjXA3jEgpt7RrEecPSvnX4LKjmmvROa3e8HnFm2zMd1rCqpLKjbrwN4qyXsehOW6UKJuhnuz4-dK9JKRwK6kxHknSIDr35Dc-Rb3JQlaHsxf1xJag3ZomOKTMEVEhpCYIbDjOG2SwQqkn6IwhTRQiveA_v4v0aEFpM',
    coverAlt: 'Gold POS System dashboard',
    subtitle: 'Retail Point-of-Sale, Inventory & Audit Log Platform',
    stats: [
      { value: '3', label: 'Months', isNumeric: true },
      { value: 'POS', label: 'System' },
      { value: 'PDF', label: 'Reports' },
    ],
    specClientLabel: 'Client',
    specClientValue: 'PT Khansa Madina Jaya',
    specStackLabel: 'Tech Stack',
    specStackValue: 'Laravel, Blade, Tailwind CSS, MySQL, DomPDF',
    specTimelineValue: 'December 2025 — February 2026',
    brief:
      'PT Khansa Madina Jaya needed a reliable point-of-sale and inventory system for a gold retail workflow—one that could handle live buy and sell pricing, daily expense tracking, and strict accountability across every transaction.',
    outcome:
      'I designed and built the full-stack application in Laravel and MySQL, integrating real-time gold price management, automated audit logging for sensitive price and stock changes, and instant DomPDF financial reporting.',
    highlights: [
      'Live buy and sell gold price management with instant POS transaction calculations',
      'Integrated audit log tracking user actions, stock adjustments, and price updates',
      'Daily expense tracking and automated DomPDF receipts and financial reports',
    ],
  },
  {
    slug: 'meli',
    category: 'Backend',
    featuredOnHome: false,
    homeBadge: 'Backend & API',
    worksBadge: 'Backend & API',
    highlightBadge: false,
    organization: 'GDG on Campus UGM',
    title: 'MeLi — Health Literacy Platform',
    homeSummary:
      'Engineered the PHP & Laravel backend infrastructure, REST API endpoints, and technical documentation for a health-fact social platform.',
    worksSummary:
      'Engineered the PHP & Laravel backend infrastructure, REST API endpoints, and technical documentation for a health-fact social platform.',
    timelineShort: 'Feb – May 2025',
    techShort: 'PHP · Laravel · REST API',
    coverImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCSyZeMBMZmobSs7UMkmtqbm4qs88X1Y4yk-RjsKtOEtPqWhK0zrJ66UKhhk-O_Y4rolpxJy0GZ5daYYOmY5p72y5I_-k-429koKQu4V1au5LRZzsBOOZSPp8Ajp7tpm9aXZq82-G7TDRP0bVc5gOi3aqSpfMuTA0OqizbR9hP1HPjyXnERkOuekdhOyXTfJJ_9wUGV-sqz5OX6NL1y7H0XFedNcQM5BVlg4FLqH2miAERayRHCQvNdptw',
    coverAlt: 'MeLi health literacy and social platform landing page',
    subtitle: 'Backend Infrastructure, REST APIs & Technical Documentation',
    stats: [
      { value: '4', label: 'Months', isNumeric: true },
      { value: 'PHP', label: 'Laravel' },
      { value: 'REST', label: 'APIs' },
    ],
    specClientLabel: 'Organization',
    specClientValue: 'GDG on Campus UGM',
    specStackLabel: 'Tech Stack',
    specStackValue: 'PHP, Laravel, REST API, MySQL',
    specTimelineValue: 'February — May 2025',
    brief:
      'Built with GDG on Campus UGM, MeLi is a health-literacy social platform designed to share verified medical facts, enable health consultations, and help people avoid dangerous health misinformation.',
    outcome:
      'I engineered the PHP and Laravel backend infrastructure, built REST API endpoints for user discussions and verified health content, and authored clear technical documentation to keep the team aligned.',
    highlights: [
      'Engineered scalable PHP & Laravel backend services for health content and discussions',
      'Designed clean REST API endpoints for authentication, consultations, and feed delivery',
      'Authored API specs and technical documentation for smooth cross-team collaboration',
    ],
  },
  {
    slug: 'era-solusi-data',
    category: 'Product',
    featuredOnHome: false,
    homeBadge: 'Product & UI',
    worksBadge: 'Product & UI',
    highlightBadge: false,
    organization: 'PT Era Solusi Data',
    title: 'Software Delivery & SRS Architecture',
    homeSummary:
      'Led cross-functional product execution, authored Software Requirements Specifications (SRS), process flows, and UI/UX mockups.',
    worksSummary:
      'Led cross-functional product execution, authored Software Requirements Specifications (SRS), process flows, and UI/UX mockups.',
    timelineShort: 'Apr – Sep 2023',
    techShort: 'SRS · Process Flows · UI/UX',
    subtitle: 'Cross-Functional Product Execution, Requirements Specs & UI/UX Mockups',
    stats: [
      { value: '6', label: 'Months', isNumeric: true },
      { value: 'SRS', label: 'Specs' },
      { value: 'UI/UX', label: 'Flows' },
    ],
    specClientLabel: 'Company',
    specClientValue: 'PT Era Solusi Data',
    specStackLabel: 'Role & Focus',
    specStackValue: 'Project Manager Intern — SRS, Process Flows & UI/UX Mockups',
    specTimelineValue: 'April — September 2023',
    brief:
      'During my six-month internship at PT Era Solusi Data, I supported software delivery by translating business goals into structured requirements, clear process diagrams, and actionable product designs for engineering teams.',
    outcome:
      'I led cross-functional coordination across product and engineering, authored Software Requirements Specifications (SRS), mapped system process flows, and created UI/UX mockups that guided implementation from kickoff to delivery.',
    highlights: [
      'Authored detailed Software Requirements Specifications (SRS) for engineering alignment',
      'Designed process diagrams and user flows to clarify system behavior early',
      'Created UI/UX mockups and coordinated cross-functional delivery milestones',
    ],
  },
];

export const COLLABORATION_OPTIONS: CollaborationOption[] = [
  {
    icon: 'code',
    title: 'Joining Your Engineering Team',
    description:
      'Open to full-time, part-time, or internship roles building reliable web apps with PHP, Laravel, Livewire, JavaScript, and PostgreSQL/MySQL.',
  },
  {
    icon: 'bolt',
    title: 'Building Custom Web Systems',
    description:
      'Happy to help you ship admin portals, POS & inventory tools, interactive JavaScript frontends, or clean REST APIs tailored to how your business works.',
  },
  {
    icon: 'security',
    title: 'Security & Access Control',
    description:
      'Need safer user permissions? I can set up Role-Based Access Control, audit logging, and secure backend workflows.',
  },
];
