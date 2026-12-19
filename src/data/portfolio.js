export const personal = {
  name: 'Sourav Kumar Mahato',
  role: 'Senior Full Stack Engineer',
  stack: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
  tagline: 'I build products end to end, and I stay with them until they work.',
  summary:
    'For 8.5+ years I have built and shipped web and mobile products across SaaS, fintech and banking, several of them from an empty repository. I take work from design to production, I understand the problem behind what I am delivering, and teams rely on me to see it through.',
  email: 'souravkumar1329@gmail.com',
  whatsapp: '7501751001',
  github: 'https://github.com/skmahato',
  linkedin: 'https://www.linkedin.com/in/skmahato',
  location: 'Bengaluru, India',
  availability: 'Open to global / remote roles',
};

export const stats = [
  { value: '8.5+', label: 'Years shipping products' },
  { value: '0→1', label: 'Products built from scratch' },
  { value: '3', label: 'Industries: SaaS, fintech, banking' },
  { value: '10+', label: 'Teams building on my shared UI library' },
];

export const about = {
  paragraphs: [
    'I learned to build by doing all of it. At Kreeti I took client projects from scratch through testing and deployment, wrote backend services in Ruby on Rails and Node.js alongside the frontend, and kept live codebases healthy: debugging, adding features and shipping fixes. That is where I built Node.js services for Riverr and worked on Brandcil.',
    'At Paytm I built the Incentives Platform from scratch and delivered the rule engine that lets admins configure targets and incentives without engineering help. At SberBank I led the frontend of the Anti-Money Laundering module, and now work on the shared component library and micro-frontend architecture that 10+ teams build on.',
    'What stays the same across all of it: I find out who the thing is for before I build it, whether that is a field executive checking incentives, a compliance officer reviewing alerts or a print shop owner automating orders. Then I own it through production.',
    'I still build on my own time. FileLens is a tool I took from idea to deployed product by myself, with Claude as my pair. I use Claude daily for testing, optimization, refactoring and planning, and I am currently learning RAG.',
  ],
  strengths: [
    {
      title: 'Ownership',
      body: 'Takes modules from design to production; has built several products from scratch.',
    },
    {
      title: 'Full-stack delivery',
      body: 'React, TypeScript, Node.js, GraphQL and REST APIs, with cloud experience on AWS and GCP.',
    },
    {
      title: 'Adaptability',
      body: 'Delivered across banking, fintech and SaaS; actively adopts new tools, including AI.',
    },
    {
      title: 'Scalable architecture',
      body: 'Shared component libraries, micro frontends and Feature-Sliced Design that let many teams build consistently and deploy independently.',
    },
    {
      title: 'Leadership',
      body: 'Mentors junior engineers, leads small teams, and collaborates closely with product and backend teams.',
    },
  ],
};

export const experience = [
  {
    title: 'Senior Software Engineer',
    company: 'SberBank',
    url: 'https://sberbank.co.in/',
    location: 'Bengaluru',
    period: 'Jul 2024 – Present',
    points: [
      'Core Frontend Team (Nov 2025 – Present): building cladera-ui, a shared React and TypeScript component library on Material UI, documented in Storybook and used by 10+ frontend teams across Sber to remove duplicated work and keep design and UI consistent.',
      'Working on micro-frontend architecture so each team can build and deploy its changes independently of other teams.',
      'Led frontend design, development and maintenance of the Anti-Money Laundering (AML) module, used by compliance officers and regional managers to review transaction alerts and act on them.',
      'Architected scalable, maintainable frontends using TypeScript, GraphQL, Feature-Sliced Design (FSD) and Material UI.',
      'Collaborate with backend, product and other frontend teams to optimize data flow, API contracts and overall functionality.',
      'Use Claude across the development lifecycle for test creation, performance optimization, refactoring and technical planning.',
    ],
    tech: ['React', 'TypeScript', 'GraphQL', 'Material UI', 'Storybook', 'Micro Frontends', 'Feature-Sliced Design'],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Paytm (Paytm Money)',
    url: 'https://www.paytmmoney.com/',
    location: 'Bengaluru',
    period: 'Nov 2021 – Jul 2024',
    points: [
      'Built from scratch an Incentives Platform for field service executives to track targets, salary points and incentives.',
      'Designed and delivered an Incentives Rule Engine that lets admins configure the rules that determine targets and incentives, without engineering help.',
      'Contributed to International Equity, a platform for retail customers to invest in international stock markets.',
      'Mentored junior engineers through onboarding, code reviews and day-to-day guidance.',
    ],
  },
  {
    title: 'Website Build Specialist II',
    company: 'DealerSocket India Pvt. Ltd.',
    url: 'https://dealersocket.com/',
    location: 'Bengaluru',
    period: 'Aug 2020 – Nov 2021',
    points: ['Wrote custom code to add features and functionality to dealership websites.'],
  },
  {
    title: 'Web Engineer',
    company: 'Kreeti Technologies Pvt. Ltd.',
    url: 'http://www.kreeti.com/',
    location: 'Kolkata',
    period: 'Mar 2018 – Jul 2020',
    points: [
      'Built projects from scratch, including testing and deployment, and maintained live codebases: debugging, adding features and shipping fixes.',
      'Developed backend services in Ruby on Rails and Node.js, alongside frontend work on client projects.',
      'Built Node.js services for Riverr, a SaaS workflow automation platform for print-on-demand businesses.',
      'Worked on Brandcil, a B2B multi-tenant social media toolkit with scheduled posting across platforms.',
      'Mentored new hires and led small teams; won the Most Improved Employee award (2018 – 2019).',
    ],
  },
];

export const projects = [
  {
    title: 'Riverr',
    subtitle: 'Print-on-demand workflow automation SaaS',
    org: 'Kreeti Technologies',
    role: 'Developer',
    period: '2018 – 2020',
    url: 'https://riverr.app/',
    linkLabel: 'riverr.app',
    featured: true,
    points: [
      'SaaS workflow software for print-on-demand entrepreneurs, built to automate the print-on-demand business.',
      'Built Node.js services for the platform. The product is live today at riverr.app.',
    ],
    tech: ['Node.js', 'SaaS'],
  },
  {
    title: 'FileLens',
    subtitle: 'Privacy-first file viewer',
    org: 'Personal project',
    role: 'Creator · Built with Claude',
    url: 'https://filelens-2wk.pages.dev/',
    linkLabel: 'Open FileLens',
    featured: true,
    points: [
      'Free online viewer for Excel, CSV and JSON files that runs entirely in the browser: no upload, no server, no sign-up.',
      'Includes support for analyzing Groww and INDmoney reports for ITR.',
      'Idea, build and deployment all mine; live on Cloudflare Pages.',
    ],
    tech: ['Runs in the browser', 'Cloudflare Pages'],
  },
  {
    title: 'Incentives Platform & Rule Engine',
    subtitle: 'Built from scratch',
    org: 'Paytm',
    role: 'Developer',
    period: '2021 – 2024',
    points: [
      'Platform for field service executives to track targets, salary points and incentives.',
      "Companion internal rule engine where admins create the rules that decide each executive's targets and incentives.",
    ],
  },
  {
    title: 'Anti-Money Laundering Module',
    subtitle: 'Banking compliance platform',
    org: 'SberBank',
    role: 'Frontend Lead',
    period: 'Jul 2024 – Nov 2025',
    points: [
      'Platform for compliance officers and regional managers to view transaction alerts and take action based on the information provided.',
      'Led frontend design, development and maintenance.',
    ],
    tech: ['React', 'TypeScript', 'GraphQL', 'Material UI', 'Feature-Sliced Design'],
  },
  {
    title: 'cladera-ui',
    subtitle: 'Shared component library',
    org: 'SberBank',
    role: 'Core Frontend Team',
    period: 'Nov 2025 – Present',
    points: [
      'Shared UI component library used by 10+ frontend teams, removing redundant implementations and keeping design consistent across products.',
      'Documented in Storybook and paired with micro frontends, so teams deploy independently.',
    ],
    tech: ['React', 'TypeScript', 'Material UI', 'Storybook', 'Micro Frontends'],
  },
  {
    title: 'Brandcil',
    subtitle: 'Social media toolkit',
    org: 'Kreeti Technologies',
    role: 'Developer',
    period: '2018 – 2020',
    url: 'http://brandcil-dev.com/',
    points: [
      'B2B multi-tenant social media toolkit that lets users schedule posts to different social platforms at a set date and time.',
    ],
  },
];

export const skills = {
  Frontend: ['JavaScript', 'TypeScript', 'React.js', 'Redux', 'React Native', 'Material UI', 'Storybook', 'Bootstrap'],
  'Backend & APIs': ['Node.js', 'Ruby on Rails', 'GraphQL', 'REST APIs', 'Swagger'],
  'Cloud & DevOps': ['AWS', 'GCP', 'Docker', 'CI/CD', 'Git'],
  Architecture: ['Micro frontends', 'Design systems & component libraries', 'Feature-Sliced Design', 'Multi-tenant SaaS'],
  'AI-Assisted Engineering': ['Claude (Anthropic)', 'Test generation', 'Optimization', 'Refactoring', 'Planning'],
  'Tools & Practices': ['Postman', 'Insomnia', 'Agile'],
};

export const learning = ['RAG (retrieval-augmented generation)', 'Docker, hands-on'];

export const education = {
  degree: 'B.Tech, Electronics and Communication Engineering',
  school: 'Siliguri Institute of Technology, Siliguri',
  period: 'Aug 2013 – Jun 2017',
  languages: ['English', 'Hindi', 'Bengali'],
  award: 'Most Improved Employee, Kreeti Technologies (2018 – 2019)',
};
