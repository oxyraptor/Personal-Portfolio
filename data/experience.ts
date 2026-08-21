export type ExperienceEntry = {
  year: string;
  title: string;
  company: string;
  location?: string;
  notes: string[];
};

export const experience: ExperienceEntry[] = [
  {
    year: 'Jan 2026 - Present',
    title: 'Jr. AI Engineer',
    company: 'NerdTech LLC',
    location: 'Nashik, MH',
    notes: [
      'Developed backend systems using Python and FastAPI for scalable applications.',
      'Designed and maintained REST APIs for handling data processing and integration.',
      'Debugged and optimized application performance, improving system efficiency by ~40%.',
      'Worked with databases (PostgreSQL, SQLite) for data storage and retrieval.',
      'Collaborated with cross-functional teams across development and testing phases.',
      'Participated in code reviews and improved code quality and maintainability.',
    ],
  },
  {
    year: 'Jan 2025 - Feb 2025',
    title: 'Python and Front-end developer',
    company: 'Next IN Soft',
    location: 'Nashik, MH',
    notes: [
      'Developed backend services using FastAPI for an Inventory Management System.',
      'Built and tested REST APIs, ensuring reliable data validation and response handling.',
      'Improved system performance and debugging efficiency during development cycles.',
      'Collaborated with team to deliver clean and maintainable production-ready code.',
    ],
  },
  {
    year: 'Jun 2025 - Jul 2025',
    title: 'IT Intern',
    company: 'Nashik Municipal Smart City Development Corporation Ltd. (NMSCDCL)',
    location: 'Nashik, MH',
    notes: [
      'Assisted in system testing, data validation, and documentation.',
      'Worked in structured development environments following SDLC practices.',
      'Ensured execution accuracy and improved workflow reliability.',
    ],
  },
];
