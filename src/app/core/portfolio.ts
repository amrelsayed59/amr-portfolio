const migration = 'v13 → v21';
const upgradeScope = '50–100';
const performanceGain = '~30–40%';

// The primary timeline runs continuously from Otex. Concurrent roles add no time.
const careerStart = new Date('2018-05-01');
const firstMonth = careerStart.toLocaleDateString('en-US', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
});

export function yearsOfExperience(asOf: Date): number {
  const years = asOf.getUTCFullYear() - careerStart.getUTCFullYear();
  return asOf.getUTCMonth() < careerStart.getUTCMonth() ? years - 1 : years;
}

const experience = `${yearsOfExperience(new Date())}+`;

export const portfolio = {
  personal: {
    name: 'Amr Ahmed Elsayed',
    title: 'Senior Software Engineer',
    specialization: 'Frontend-focused | Angular | React | TypeScript',
    headline: 'I lead frontend modernization and build real-time applications.',
    description:
      `I’ve spent ${experience} years building enterprise software with Angular, React and TypeScript. At RealSoft, I own frontend architecture and deliver features across PostgreSQL, REST APIs and the UI.`,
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
    { value: experience, label: 'Years of experience' },
    { value: migration, label: 'Angular migration' },
    { value: `~${upgradeScope}`, label: 'Modules & components upgraded' },
    { value: performanceGain, label: 'Performance improvement' },
    { value: '8', label: 'Engineers using Sawtak’s architecture' },
  ],
  about: [
    'I own the frontend architecture of two enterprise products at RealSoft. I design module boundaries that let engineers work in parallel and keep applications maintainable as new features ship.',
    'On Real Data Flow, I led an Angular migration while the team continued shipping features. On Sawtak, I designed the Angular frontend for live campaign messaging and notifications.',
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
        'Server-Driven UI',
        'State Management',
        'Performance Optimization',
      ],
    },
    {
      title: 'Backend & Data Engineering',
      items: ['Node.js', 'NestJS', 'PostgreSQL', 'SQL', 'TypeORM', 'Redis'],
    },
    {
      title: 'APIs & Integrations',
      items: [
        'REST API Design & Integration',
        'WebSockets',
        'Socket.IO',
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
      location: 'Jordan . Remote',
      points: [
        'I own frontend architecture for Real Data Flow and Sawtak. I work with backend engineers to define REST APIs and take features from design through production.',
      ],
      impact: {
        project: 'Real Data Flow',
        cards: [
          {
            title: 'Angular modernization',
            metric: migration,
            icon: 'code',
            description: `I led the migration of roughly ${upgradeScope} modules and components. We preserved existing functionality while the team continued shipping features.`,
          },
          {
            title: 'Application performance',
            metric: performanceGain,
            icon: 'gauge',
            description: 'Targeted refactoring and architectural changes improved application performance and made the codebase easier to maintain.',
          },
          {
            title: 'QueryPro server-driven UI',
            metric: '',
            icon: 'layers',
            description: 'I designed and built the Angular presentation layer for QueryPro. The API supplies the content, while Angular controls the layout and interactions.',
          },
          {
            title: 'End-to-end feature delivery',
            metric: '',
            icon: 'data',
            description: 'For Active Collections, I built REST APIs with Node.js and NestJS and connected an Angular grid to existing PostgreSQL views.',
          },
        ],
      },
    },
    {
      role: 'Frontend Engineer',
      company: 'Micro Engineering (METI)',
      impact: null,
      dates: 'May 2021 – February 2023',
      location: 'Cairo, Egypt . Remote',
      points: [
        'Built and maintained scalable Angular applications.',
        'Improved code quality and made interfaces more consistent across modules.',
      ],
    },
    {
      role: 'Frontend Engineer',
      company: 'Safa Soft Technology',
      impact: null,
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
      impact: null,
      dates: `${firstMonth} – August 2019`,
      location: 'Egypt',
      points: [
        'Built user-facing features and reusable libraries.',
        'Optimized web application performance and implemented client-side input validation.',
      ],
    },
  ],
  partTimeExperiences: [
    {
      company: 'eVision – Digital Financial Systems',
      role: 'Senior Frontend Engineer',
      dates: 'October 2022 – September 2023',
      location: 'Egypt · Remote',
      website: 'https://www.evision360.com',
      description:
        'Digital infrastructure software provider serving the finance and banking industry, with solutions covering financial operations, payment processing, compliance, AML screening, fraud risk management, and reconciliation.',
      skills: [],
    },
    {
      company: 'T2',
      role: 'Senior Frontend Developer',
      dates: 'July 2022 – June 2023',
      location: 'Saudi Arabia · Remote',
      website: 'https://t2.sa',
      description: 'A Saudi technology group that builds digital platforms and enterprise software.',
      skills: ['Angular', 'TypeScript'],
    },
    {
      company: 'Malaeb',
      role: 'Frontend Developer',
      dates: 'October 2021 – September 2022',
      location: 'Bahrain · Remote',
      website: 'https://malaebapp.com',
      description: 'A community sports app where people join matches, book venues and discover sports activities.',
      skills: [],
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
        'Built direct and group chat in Angular. I used Socket.IO for live events, RxJS to update the inbox and header, and REST APIs to keep unread counts and conversation history in sync.',
      ],
      technologies: ['Angular', 'TypeScript', 'Socket.IO', 'RxJS', 'REST APIs', 'Frontend Architecture'],
      url: 'https://www.sawtak-me.com',
      image: 'images/sawtak.webp',
      architecture: {
        title: 'Real-time messaging architecture',
        flows: [
          {
            name: 'Socket.IO + REST',
            kind: 'realtime',
            legend: ['Live events', 'REST calls'],
            components: [
              {
                title: 'Inbox Component',
                icon: 'chat',
                detail: 'Direct and group conversations, attachments and seen state',
              },
              {
                title: 'Header and Notifications',
                icon: 'bell',
                detail: 'Live alerts, notification list and unread counters',
              },
            ],
            socket: {
              title: 'Centralized Socket Service',
              detail: 'One injectable Angular service sends chat actions and publishes incoming events to the inbox and header.',
              pipeline: ['Socket events', 'RxJS Subjects', 'Observables'],
            },
            rest: {
              title: 'REST API Integration',
              chat: 'Load the inbox and conversation history. Mark open conversations as seen.',
              alerts: 'Fetch notifications and unread counts.',
            },
            gateway: {
              title: 'NestJS Socket.IO Gateway',
              detail: 'Routes direct and group events and manages group room membership.',
            },
            apis: [
              { title: 'Chat APIs', detail: 'Inbox, history and seen state' },
              { title: 'Notification APIs', detail: 'Notifications and unread counts' },
            ],
            insight: 'The conversation ID determines whether the inbox appends the message to the open thread or refreshes the list while the user keeps reading.',
          },
        ],
      },
      caseStudy: {
        title: 'Real-Time Messaging & Event-Driven Frontend Architecture',
        intro:
          'Designed and implemented the Angular frontend architecture for real-time chat and notifications using Socket.IO and RxJS. Built a centralized socket service to distribute events across application components, supporting direct messaging, group conversations, attachments, live notifications, and unread message indicators. Integrated REST APIs to synchronize conversation history, inbox data, and message seen state.',
        steps: [
          {
            title: 'Keep socket logic in one place',
            description: 'I exposed Socket.IO events as RxJS Observables through an injectable Angular service. Components subscribe to the events they use and unsubscribe when destroyed.',
          },
          {
            title: 'Manage conversations',
            description: 'I built flows to start direct and group conversations, validate file attachments and update the inbox when group membership changes.',
          },
          {
            title: 'Update the right view',
            description: 'I connected incoming events to the inbox and header. A notification triggers a live alert and REST calls to refresh the notification list and unread count.',
          },
        ],
        scenarios: [
          {
            title: 'Conversation open',
            steps: [
              'The Socket.IO client receives a message.',
              'The socket service publishes the event through an RxJS Subject.',
              'The inbox matches the conversation ID to the open thread.',
              'The inbox appends the message to that thread.',
              'The frontend marks the conversation as seen through the REST API.',
              'The inbox refreshes its conversation list.',
            ],
          },
          {
            title: 'Conversation closed',
            steps: [
              'The Socket.IO client receives a message.',
              'The inbox identifies a different conversation ID.',
              'The frontend refreshes the inbox and relevant unread indicators.',
              'The active conversation stays open and unchanged.',
            ],
          },
        ],
      },
    },
    {
      name: 'Real Data Flow',
      category: 'Data Integration & Governance System',
      description:
        'I led the migration from Angular 13 to Angular 21 and owned features spanning the interface, REST APIs and database views.',
      role: 'Senior Frontend Engineer',
      contributions: [
        'For Active Collections, I implemented server-side filtering and pagination so users could search without loading every record in the browser.',
        'In DataPortal, part of Real Data Flow, I built the Angular views that let QueryPro users explore chatbot answers as maps, charts and tables.',
      ],
      technologies: ['Angular', 'Server-Driven UI', 'Node.js', 'NestJS', 'PostgreSQL', 'TypeORM'],
      url: 'https://www.realsoft-me.com/realdata-flow',
      image: 'images/real-data-flow.webp',
      architecture: {
        title: 'Enterprise architecture',
        flows: [
          {
            name: 'Active Collections',
            kind: 'exchange',
            legend: ['Requests', 'Results'],
            nodes: [
              {
                layer: 'Frontend',
                title: 'Angular application',
                icon: 'screen',
                detail: 'Reusable components, data grids and advanced filtering',
                link: { forward: 'Filters', reverse: 'Records' },
              },
              {
                layer: 'API',
                title: 'Node.js & NestJS',
                icon: 'api',
                detail: 'REST APIs and business logic',
                link: { forward: 'Query', reverse: 'Rows' },
              },
              {
                layer: 'Data',
                title: 'PostgreSQL',
                icon: 'data',
                detail: 'Database views read through the TypeORM data access layer',
                link: null,
              },
            ],
            insight: 'When filters change quickly, Angular cancels the previous request so a late response can’t overwrite newer results.',
          },
          {
            name: 'QueryPro',
            kind: 'querypro',
            source: 'Chatbot API',
            response: 'Structured UI Response',
            component: 'QueryPro Angular Component',
            stages: [
              {
                title: 'Response Processing',
                detail: 'Read the message status and available content.',
              },
              {
                title: 'Presentation State',
                detail: 'Build the available tabs and track the active tab.',
              },
              {
                title: 'Conditional Rendering',
                detail: 'Use Angular template conditions to show the relevant views.',
              },
            ],
            output: 'Predefined Reusable Angular Views',
            views: [
              { title: 'Resource Cards', icon: 'cards' },
              { title: 'Leaflet Maps', icon: 'pin' },
              { title: 'Summary', icon: 'summary' },
              { title: 'Data Tables', icon: 'table' },
              { title: 'Charts', icon: 'chart' },
            ],
            legend: ['Response flow'],
            insight: 'The backend can update content in existing views without a frontend release. New view types or interactions require frontend implementation and deployment.',
          },
        ],
      },
      caseStudy: {
        title: 'Active Collections',
        intro:
          'I owned this feature end to end. It gives users an Angular grid where they can explore collections and narrow the results with advanced filters.',
        steps: [
          {
            title: 'Database views',
            description:
              'I used TypeORM to read collection records from existing PostgreSQL views.',
          },
          {
            title: 'REST APIs',
            description:
              'I built REST endpoints in Node.js and NestJS that apply the search criteria and return a page of matching records.',
          },
          {
            title: 'Angular grid',
            description:
              'I connected advanced filters to the grid. RxJS switchMap cancels stale requests when users change the filters before the API responds.',
          },
        ],
      },
      additionalCaseStudies: [
        {
          title: 'QueryPro Server-Driven UI',
          intro:
            'Designed and implemented the server-driven UI architecture for QueryPro, part of the Real Data Flow ecosystem. Built an Angular-based presentation layer that translates structured chatbot API responses into interactive views, including resource cards, maps, summaries, data tables, and charts. Enabled backend-controlled content updates for supported UI components without requiring frontend redeployment.',
          steps: [
            {
              title: 'Process the response',
              description: 'I integrated the chatbot API with QueryPro in DataPortal. The Angular component reads the response status and checks which fields are present.',
            },
            {
              title: 'Keep track of each answer',
              description: 'I built tabs for the summary, table and chart data available in each answer. Each message keeps its own active tab as the user explores the conversation.',
            },
            {
              title: 'Render supported views',
              description: 'I used template conditions and reusable Angular components to present the data. For example, the API supplies the cards and Angular handles their layout and scrolling.',
            },
          ],
        },
      ],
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
