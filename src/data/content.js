// Edit this file to update the site content. Nothing else needs to change.

export const profile = {
  name: 'Karan Rajbhar',
  alsoKnownAs: 'Karan Kumar',
  role: 'Data Analyst & Node.js Backend Developer',
  location: 'Surat, Gujarat, India',
  availability: 'Immediate joiner',
  email: 'karanrajbhar.web@gmail.com',
  github: 'https://github.com/KaranRay444',
  linkedin: 'https://www.linkedin.com/in/karanray444/',
  summary:
    'I work with data during the day and build backends after hours. My core stack is SQL and BigQuery for analysis, and Node.js, Express and MongoDB for APIs and web applications.',
};

export const marqueeItems = [
  'SQL',
  'BigQuery',
  'Node.js',
  'Express',
  'MongoDB',
  'REST APIs',
  'Data Cleaning',
  'Data Validation',
  'JavaScript',
  'Git & GitHub',
];

export const skillGroups = [
  {
    title: 'Data',
    skills: ['SQL', 'Google BigQuery', 'Data Analysis', 'Data Cleaning', 'Data Validation', 'Reporting'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Passport.js Auth', 'API Design'],
  },
  {
    title: 'Frontend & Tools',
    skills: ['JavaScript', 'HTML5', 'CSS', 'Bootstrap', 'EJS', 'Git', 'GitHub'],
  },
];

export const projects = [
  {
    title: 'Sales Analytics API + Dashboard',
    status: 'In progress — deploying soon',
    description:
      'A sales analytics system with CSV import, row-level validation with an import_errors table, analytics APIs and a chart dashboard, backed by PostgreSQL.',
    highlights: ['CSV import with validation', 'Analytics REST APIs', 'Dashboard UI', 'Automated tests and CI'],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JavaScript'],
    link: null,
    linkLabel: null,
  },
  {
    title: 'Cozio',
    status: 'Live',
    description:
      'A full-stack listings web application with authentication, listings management and a MongoDB-backed data layer, deployed and running in production.',
    highlights: ['Full-stack web app', 'Authentication', 'Listings CRUD', 'Deployed on Render'],
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    link: 'https://cozio.onrender.com/',
    linkLabel: 'View live site',
  },
  {
    title: 'LanCall',
    status: 'Built and tested locally',
    description:
      'A local-network IP calling app that connects phones, Windows and the web on the same network, with inline photos and honest delivery status.',
    highlights: ['Local-network calling', 'Phone, Windows and web', 'Inline photo sharing'],
    stack: ['JavaScript', 'WebSockets', 'Networking'],
    link: null,
    linkLabel: null,
  },
];

export const experience = {
  role: 'Data Analyst',
  period: 'February 2026 — Present',
  points: [
    'Build SQL and BigQuery reporting pipelines used for recurring business reports.',
    'Clean and validate incoming data so reports stay accurate and consistent.',
    'Turn raw operational data into clear, decision-ready summaries.',
  ],
};

export const education = {
  degree: 'Bachelor of Computer Applications (BCA)',
  school: 'Veer Narmad South Gujarat University (VNSGU)',
  year: '2025',
};
