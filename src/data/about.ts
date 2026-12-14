export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export const ABOUT_DATA = {
  name: 'Ahmadjon Ortuqov',
  role: 'Software Engineering Intern @ Bravellon • Systems & Quant Builder',
  location: 'Warsaw, Poland',
  education: {
    institution: 'Polish-Japanese Academy of Information Technology (PJAIT / PJATK)',
    degree: 'Bachelor in Computer Science (Cybersecurity Specialization)',
    gpa: '4.0 / 5.0',
    expectedGraduation: 'Expected Feb 2027',
    diplomaProject:
      'Statistical Steganography Detection Browser Extension (entropy, chi-square, and histogram anomaly pipeline)',
    focus: 'Cybersecurity, Distributed Systems, Quantitative Infrastructure & Software Architecture',
    coursework:
      'Calculus, Linear Algebra, Statistics, Bioinformatics (Foundational ML & Genomic/Proteomic Data Pipelines), Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, Cryptography, Network Security',
    location: 'Warsaw, Poland',
  },
  bio: [
    "I'm a Software Engineering Intern at Bravellon and a final-year Computer Science (Cybersecurity) student at PJAIT/PJATK in Warsaw.",
    "I like understanding how things work under the hood. Most of my engineering time is spent designing systems, quantitative models, and products where correctness, latency, and architecture actually matter.",
    "I prefer building robust software from first principles over stitching together bloated frameworks. Whether that means packing game boards into 64-bit CPU registers, streaming market data over WebSockets without look-ahead bias, or creating native distraction shielding in Swift, I care deeply about craftsmanship and engineering taste.",
  ],
  experience: [
    {
      role: 'Software Engineering Intern',
      company: 'Bravellon',
      location: 'Warsaw, Poland',
      period: 'Aug 2026 – Present',
      highlights: [
        'Built internal software and workflow automation using Python and SQL to track employee working hours and calculate worker earnings automatically, replacing manual payroll calculations.',
        'Implemented automated document signing workflows with Python, JavaScript, HTML, and CSS to speed up internal approvals and cut down repetitive administrative work.',
        'Developing an internal accounting analytics web tool using Python, SQL, JavaScript, HTML, and CSS to track company income and expenses and give clearer visibility into spending.',
      ],
    },
    {
      role: 'Freelance Software Engineer',
      company: 'Self-employed',
      location: 'Remote',
      period: '2023 – Present',
      highlights: [
        'Built and deployed backend systems, automated accounting and reporting pipelines, bots, and ordering web applications for small businesses in logistics, hospitality, and finance, reducing manual data entry and errors.',
      ],
    },
    {
      role: 'Online Mathematics & English Tutor',
      company: 'Self-employed',
      location: 'Remote',
      period: '2022 – Present',
      highlights: [
        'Provide 1-on-1 tutoring in Mathematics and English to school and university students with progress tracking and exam-focused study plans.',
      ],
    },
    {
      role: 'Mathematics & English Tutor',
      company: 'Lyceum for Gifted Students',
      location: 'Dushanbe, Tajikistan',
      period: '2020 – 2022',
      highlights: [
        'Taught classroom and online groups of gifted students, writing custom problem sets and mock exams for mathematics olympiads and university entrance exams.',
      ],
    },
  ] as ExperienceEntry[],
  certifications: [
    'Google Cybersecurity Analyst Professional Certificate (SIEM, Threat Detection, Incident Response, Linux Security)',
  ],
  community: [
    'Volunteer, Google Developer Groups (GDG) Warsaw & WAWTECH Conferences (2024 – Present)',
  ],
  languages: ['English (C1)', 'Russian (B2)', 'Polish (Pre-Intermediate)'],
  interests: [
    'Quantitative finance & market microstructure',
    'Distributed systems & low-latency execution engines',
    'Systems programming (C, C++, Swift, Python)',
    'Database internals & lock-free concurrency',
    'Minimalist product design & developer tooling',
  ],
  philosophy: [
    'No fake metrics: measure real latency, real slippage, real throughput.',
    'Fast software feels respectful: zero bloat, instant response, clean boundaries.',
    'Failure is instructive: what broke and why matters more than a sanitized feature list.',
  ],
};
