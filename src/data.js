export const profile = {
  name: 'Asfiya Yusuf',
  title: 'Software Developer',
  headline: 'I build business applications from the screen to the database.',
  summary:
    'Software Developer with 4 years of experience building and maintaining business applications across backend and user interface technologies. I work with Python, React.js, JavaScript, Node.js, REST APIs, SQL and Appian low-code, and I take features from requirements through testing and release. I use AI tools to speed up development and testing, and I always review their output for accuracy.',
  about2:
    'My background in software testing (500+ test cases, Playwright and Postman) gives me a strong quality mindset. I am comfortable with code reviews, Git pull-request workflows, documentation and Agile teamwork.',

  email: 'asfiya.y2704@gmail.com',
  phone: '+91 6387006948',
  whatsapp: '916387006948', // country code + number, digits only
  linkedin: 'https://www.linkedin.com/in/asfiya-yusuf-26009b127/',
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
  emailSubject: 'Opportunity for a Software Developer role',
  emailBody:
    'Hi Asfiya,\n\nI came across your portfolio and would like to connect.\n\n',
  whatsappMessage:
    'Hi Asfiya, I found your portfolio and would like to connect with you.',
}

export const facts = [
  { value: '4 years', label: 'at Telus International' },
  { value: '2 applications', label: 'Symphony and RFDB, worked on in parallel' },
  { value: '500+ test cases', label: 'created and executed' },
]

export const tracks = [
  {
    id: 'web',
    title: 'React and Node.js',
    subtitle: 'Web application development',
    points: [
      'Developed the Credential Manager module of a React.js and Node.js application as a frontend developer owning UI components and integrating them with backend services to make the module fully functional.',
      'Worked on a JavaScript-based ticketing tool, integrating its frontend and backend components to make it fully functional.',
      'Worked on the user manual (Help) portal, adding documentation and making it dynamic so users can read content updated as per each new change.',
      'Fixed challenging bugs across JavaScript and React.js applications, tracing root causes and delivering stable fixes.',
      'Integrated REST APIs to support secure credential handling and to fetch, display and manage   dynamic data, including request/response handling and error states. ',
      'Built responsive, reusable React components using Hooks, React Router, Redux, HTML5, CSS3 and Bootstrap for desktop, tablet and mobile. ',
    ],
  },
  {
    id: 'appian',
    title: 'Appian and SQL',
    subtitle: 'Symphony and RFDB applications',
    points: [
      'Worked on two applications at the same time, handling feature development, enhancements, troubleshooting and defect resolution.',
      'Independently designed and built complex modules, owning them from requirements through testing and release.',
      'Built interfaces with forms, editable grids, validations and dynamic, conditional behaviour.',
      'Developed REST API integrations with external systems, including connected systems, authentication, request and response mappings and error handling.',
      'Wrote and optimized SQL queries, joins and stored procedures, and designed data models with record types and CDTs.',
      'Built end-to-end workflows with gateways, timers, subprocesses and escalations, and automated manual activities to reduce processing effort.',
      'Improved interface performance by optimizing expression logic and data retrieval, and configured role-based and record-level security.',
    ],
  },
  {
    id: 'release',
    title: 'Build and deployment',
    subtitle: 'CI/CD and troubleshooting',
    points: [
      'Supported build and deployment of cloud-hosted applications through CI/CD pipelines, promoting releases across development, test and production.',
      'Resolved many complex defects, including critical production issues and bugs in modules built by other developers, by tracing root causes.',
      'Used Git and GitHub for branching, pull requests and code reviews, and tracked work in JIRA.',
      'Used Python alongside core development to support application and testing tasks.',
      'Delivered Knowledge Transfer sessions to colleagues and new team members.',
    ],
  },
  {
    id: 'quality',
    title: 'Testing and AI',
    subtitle: 'Software testing and AI-assisted delivery',
    points: [
      'Handled end-to-end testing of Automation Anywhere bots on virtual machines, covering functional, regression, smoke and UAT testing.',
      'Created and executed 500+ test cases from Process Definition Documents, including positive, negative, boundary-value and exception scenarios.',
      'Tested APIs with Postman, validating requests, responses, HTTP status codes and error handling.',
      'Used Fuel IX, a generative AI platform, to speed up test execution, and reviewed its output for accuracy before use.',
      'Logged defects with clear reproduction steps, then retested and regression-tested the fixes.',
    ],
  },
]

export const skillGroups = [
  { group: 'Programming', items: ['Python', 'JavaScript (ES6+)', 'Java', 'C', 'C++'] },
  {
    group: 'Frontend',
    items: ['React.js', 'Redux', 'React Router', 'React Hooks', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
  },
  {
    group: 'Backend and APIs',
    items: ['Node.js', 'REST APIs', 'JSON', 'Authentication', 'Error Handling', 'Frontend-Backend Integration'],
  },
  {
    group: 'Databases',
    items: ['SQL', 'MySQL', 'SQL Server', 'Joins', 'Stored Procedures', 'Query Optimization', 'Database Design'],
  },
  {
    group: 'Low-code (Appian)',
    items: ['SAIL', 'Sites', 'Record Types', 'Process Models', 'Expression Rules', 'CDTs', 'Connected Systems', 'RBAC'],
  },
  {
    group: 'Cloud and DevOps',
    items: ['CI/CD Pipelines', 'Build and Deployment', 'Dev/Test/Prod Releases', 'Docker (fundamentals)'],
  },
  {
    group: 'Testing',
    items: ['Playwright', 'Postman', 'Unit and End-to-End', 'Regression', 'Smoke', 'UAT'],
  },
  {
    group: 'AI tools',
    items: ['Fuel IX', 'ChatGPT', 'AI-assisted development and testing'],
  },
  {
    group: 'Tools and practices',
    items: ['Git', 'GitHub', 'Code Reviews', 'JIRA', 'VS Code', 'Agile/Scrum', 'Documentation'],
  },
]

export const internship = {
  role: 'Intern',
  company: 'Telus International',
  points: [
    'Applied Object-Oriented Programming principles in Java to real-world problems.',
    'Gained hands-on experience with SQL for database management, query writing and data manipulation.',
  ],
}

export const education = [
  { degree: 'Master of Computer Applications', school: 'Kamla Nehru Institute of Technology, Sultanpur', years: '2019 to 2022' },
  { degree: 'Bachelor of Computer Applications', school: 'Microtek College of Management & Technology (VBSPU)', years: '2014 to 2017' },
  { degree: 'Senior Secondary (ISC)', school: "St. John's School, Marhauli", years: '' },
  { degree: 'Higher Secondary (ICSE)', school: "St. John's School, Marhauli", years: '' },
]

export const certifications = [
  'Generative AI Mastermind (Outskill)',
  'AI Tools Workshop (Be10X)',
  'Data Processing Specialist',
  'Software Development Trainee',
  'Business Analyst',
  'English Comprehension',
]