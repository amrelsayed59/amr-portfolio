export const portfolio = {
  personal: {
    name: 'Amr Ahmed Elsayed',
    title: 'Senior Software Engineer',
    specialization: 'Frontend-focused | Angular | React | TypeScript',
    headline: 'Building scalable digital products through thoughtful engineering.',
    description:
      'Senior Software Engineer with 7+ years of experience building and scaling enterprise web applications. Specialized in frontend architecture, Angular, React, and TypeScript, with hands-on full-stack experience delivering reliable, data-driven products.',
    location: 'Cairo, Egypt',
    availability: 'Open to Remote / Relocation – GCC',
    email: 'amrelsayed59@outlook.com',
    phone: '+20 102 905 2960',
    linkedin: 'https://www.linkedin.com/in/amrelsayed59/',
    github: 'https://github.com/amrelsayed59',
    repositories: 'https://github.com/amrelsayed59?tab=repositories',
    cv: 'amr-ahmed-elsayed-cv.pdf',
    contactHeadline: "Have an interesting challenge? Let's build something meaningful.",
  },
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],
  stats: [
    { value: '7+', label: 'Years of experience' },
    { value: 'v13 → v21', label: 'Angular migration' },
    { value: '50–100', label: 'Modules & components upgraded' },
    { value: '~30–40%', label: 'Performance improvement' },
    { value: '8', label: 'Engineers using my architecture' },
  ],
  about: [
    'I own the frontend architecture of two enterprise products at RealSoft. I design module boundaries that let engineers work in parallel and keep applications maintainable as new features ship.',
    'On Real Data Flow, I led an Angular migration while the team continued shipping features. On Sawtak, I designed real-time chat and notifications for a live campaign platform.',
    'I work closely with backend teams on API design and take ownership of features from database views to the interface people use.',
  ],
  skills: [
    {
      title: 'Frontend Engineering',
      items: [
        'Angular (v8–v21)',
        'React',
        'TypeScript',
        'JavaScript (ES6+)',
        'RxJS',
        'Angular Signals',
        'HTML5',
        'CSS3',
        'SCSS',
        'Angular Material',
        'Bootstrap',
        'Responsive Design',
      ],
    },
    {
      title: 'Architecture & Engineering',
      items: [
        'Frontend Architecture',
        'Modular Architecture',
        'Micro-frontend principles',
        'Server-Driven UI',
        'State Management',
        'Performance Optimization',
      ],
    },
    {
      title: 'Backend & Data Engineering',
      items: ['Node.js', 'NestJS', 'PostgreSQL', 'SQL', 'Prisma', 'TypeORM', 'Redis'],
    },
    {
      title: 'APIs & Integrations',
      items: [
        'REST API Design & Integration',
        'WebSockets',
        'Socket.io',
        'Real-Time Chat & Notifications',
        'Leaflet.js',
        'Google Maps API',
      ],
    },
    {
      title: 'Tools & Delivery',
      items: ['Docker', 'Git', 'Bitbucket', 'Azure', 'CI/CD', 'Jira', 'Agile / Scrum'],
    },
  ],
  experiences: [
    {
      role: 'Senior Frontend Engineer',
      company: 'RealSoft Advanced Applications',
      dates: 'February 2023 – Present',
      location: 'Remote',
      points: [
        'Own frontend architecture for two flagship enterprise products, Real Data Flow and Sawtak.',
        'Lead modernization work to improve application performance and scalability.',
        'Build real-time features, integrate backend services and deliver changes across the data, API and UI layers.',
      ],
    },
    {
      role: 'Frontend Engineer',
      company: 'Micro Engineering (METI)',
      dates: 'May 2021 – February 2023',
      location: 'Cairo, Egypt',
      points: [
        'Built and maintained scalable Angular applications.',
        'Improved code quality and made interfaces more consistent across modules.',
      ],
    },
    {
      role: 'Frontend Engineer',
      company: 'Safa Soft Technology',
      dates: 'August 2019 – May 2021',
      location: 'Egypt',
      points: [
        'Developed reusable Angular and React components and collaborated with backend teams on REST API design.',
        'Worked in Agile teams to assess the technical feasibility of proposed interfaces and user flows.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Otex Technology',
      dates: 'May 2018 – August 2019',
      location: 'Egypt',
      points: [
        'Built user-facing features and reusable libraries.',
        'Optimized web application performance and implemented client-side input validation.',
      ],
    },
  ],
  projects: [
    {
      name: 'Sawtak',
      category: 'Election Campaign Management Platform',
      description:
        'I owned the frontend architecture for a live platform supporting multiple election campaigns and hundreds of concurrent users.',
      role: 'Senior Frontend Engineer',
      contributions: [
        'Defined the framework, state management approach and module boundaries adopted by a team of 8 engineers.',
        'Refactored legacy modules so engineers could work on independent features in parallel.',
        'Designed real-time chat and notifications with Socket.io, including reliable message delivery and reconnection handling.',
      ],
      technologies: ['Angular', 'TypeScript', 'Socket.io', 'Frontend Architecture'],
      url: 'https://www.sawtak-me.com',
      image: 'images/sawtak.webp',
      caseStudy: null,
    },
    {
      name: 'Real Data Flow',
      category: 'Data Integration & Governance System',
      description:
        'I led frontend modernization for an enterprise data platform while the team continued shipping new features.',
      role: 'Senior Frontend Engineer',
      contributions: [
        'Migrated 50–100 modules and components from Angular v13 to v21 with zero feature regressions.',
        'Improved application performance by approximately 30–40% through targeted refactoring and architectural changes.',
        'Built a server-driven chatbot UI with a normalization layer and a component registry. The team could update content without redeploying the frontend.',
      ],
      technologies: ['Angular', 'Server-Driven UI', 'Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'TypeORM'],
      url: 'https://www.realsoft-me.com/realdata-flow',
      image: 'images/real-data-flow.webp',
      caseStudy: {
        title: 'Active Collections',
        intro:
          'I owned this feature end to end. It gives users an Angular grid where they can explore collections and narrow the results with advanced filters.',
        steps: [
          {
            title: 'Database views',
            description:
              'I integrated existing database views as the source for collection records, using Prisma and TypeORM for data access.',
          },
          {
            title: 'REST APIs',
            description:
              'I built REST endpoints in Node.js and NestJS to expose the collection data to the frontend.',
          },
          {
            title: 'Angular grid',
            description:
              'I connected the grid to the API and implemented advanced filtering so users could find relevant records within a collection.',
          },
        ],
      },
    },
  ],
  approach: [
    {
      title: 'Start with the workflow',
      description: 'I look at what people need to accomplish before deciding how the UI should work.',
    },
    {
      title: 'Draw clear boundaries',
      description: 'I separate features so a change in one module stays easy to understand and maintain.',
    },
    {
      title: 'Protect the experience',
      description: 'I treat performance and existing user workflows as requirements during upgrades.',
    },
    {
      title: 'Own the delivery',
      description: 'I follow a feature from its first requirements through the API and UI into production.',
    },
  ],
  education: {
    degree: 'B.Sc. in Information Systems',
    school: 'Modern Academy',
    year: '2017',
    grade: 'Very Good',
    diplomas: [
      { name: 'Full Stack Diploma', school: 'Route Learning Center' },
      { name: 'Web Design Diploma', school: 'YAT Learning Center' },
    ],
    languages: [
      { language: 'Arabic', level: 'Native' },
      { language: 'English', level: 'Professional Working Proficiency' },
    ],
  },
} as const;
