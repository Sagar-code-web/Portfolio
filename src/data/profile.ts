export const profile = {
  name: 'SAGAR R. BORKAR',
  shortName: 'SAGAR',
  title: 'Java Developer',
  location: 'Wardha, Maharashtra 442001',
  phone: '+91 9764815319',
  email: 'Sagarborkar820@gmail.com',
  linkedin: 'https://linkedin.com/in/sagar-borkar-a2b256213',
  github: 'https://github.com/Sagar-code-web',
  photo: '/profile.jpg',
  summary:
    'MCA graduate with a strong foundation in Core Java, OOP, Data Structures, Algorithms, and Database Management. Hands-on experience developing full-stack applications using Java, Spring Boot, Hibernate, JDBC, ReactJS, and Node.js. Skilled in AI, GenAI, Prompt Engineering, ChatGPT, and Claude for intelligent automation and modern development workflows. Completed a mobile application development internship and built multiple end-to-end projects covering design, development, testing, and debugging.',
  languages: ['English', 'Hindi', 'Marathi'],
}

export const skillCategories = [
  {
    icon: '☕',
    title: 'Core Java',
    description: 'OOP, Collections, Multithreading, JDBC, Exception Handling',
  },
  {
    icon: '⚙',
    title: 'Frameworks',
    description: 'Spring Boot, Hibernate/JPA, Microservices, REST APIs',
  },
  {
    icon: '⬡',
    title: 'Web Dev',
    description: 'ReactJS, Node.js, HTML, CSS, JavaScript',
  },
  {
    icon: '◉',
    title: 'Cloud & DB',
    description: 'MySQL, MongoDB, AWS, Docker, Kafka, Kubernetes',
  },
  {
    icon: '✦',
    title: 'AI & GenAI',
    description: 'ChatGPT, Claude, Prompt Engineering, GenAI',
  },
]

export const technicalSkills = [
  {
    category: 'Programming Languages',
    items: ['Java (8/11/17/21)', 'C', 'Python'],
  },
  {
    category: 'Frameworks & APIs',
    items: ['Spring Boot', 'Hibernate/JPA', 'Microservices', 'REST APIs'],
  },
  {
    category: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'Node.js'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Oracle', 'SQL'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins'],
  },
  {
    category: 'Testing & Tools',
    items: ['JUnit', 'Mockito', 'Git', 'GitHub', 'Maven', 'Gradle', 'VS Code'],
  },
  {
    category: 'AI & GenAI',
    items: [
      'AI',
      'GenAI',
      'ChatGPT',
      'Claude',
      'Prompt Engineering',
      'Fine-Tuning',
      'RLHF',
      'NLP',
      'Deep Learning',
    ],
  },
]

export const experience = [
  {
    role: 'Mobile Application Development Intern',
    company: 'Acmegrade',
    location: 'Remote',
    duration: '2 Months',
    highlights: [
      'Collaborated with mentors and cross-functional team members to design and develop mobile application features.',
      'Implemented core programming concepts and debugging techniques to build functional application modules.',
      'Tested and debugged application modules, improving overall functionality and reliability.',
      'Adapted quickly to new tools and technologies, completing all assigned tasks within project deadlines.',
    ],
  },
]

export const projects = [
  {
    id: 1,
    title: 'Sasta Travel Website',
    category: 'Full-Stack Project',
    period: '2024 – Present',
    description:
      'Designed and developed a full-stack travel booking platform, independently managing project planning, implementation, testing, and debugging. Optimized user search and booking workflows, reducing trip planning time by 60–70%.',
    tags: ['ReactJS', 'Node.js', 'MongoDB'],
    size: 'large' as const,
    gradient: 'from-indigo-600/50 to-purple-800/50',
    image: '/projects/sasta-travel.jpg',
  },
  {
    id: 2,
    title: 'Student Analysis System',
    category: 'Academic Project',
    period: '2023 – 2024',
    description:
      'Collaborated on development of a system to automate attendance tracking, result analysis, and report generation with accurate calculations and reliable outputs.',
    tags: ['Java', 'Database Management'],
    size: 'small' as const,
    gradient: 'from-rose-500/40 to-orange-600/40',
    image: '/projects/student-analysis.jpg',
  },
  {
    id: 3,
    title: 'Matrix Education Services',
    category: 'Web Project',
    period: '2023',
    description:
      'Designed and developed an education services website to support academic institutions with a professional online presence.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    size: 'small' as const,
    gradient: 'from-cyan-500/40 to-blue-700/40',
    url: 'https://matrix-education.vercel.app/',
    image: '/projects/matrix-education.jpg',
  },
]

export const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'Tulsiram Gaikwad Patil College of Engineering, Nagpur University',
    location: 'Nagpur, Maharashtra',
    period: '2024 – 2026',
  },
  {
    degree: 'Bachelor of Arts (BA)',
    institution: 'Saraswatibai Jambhulkar Mahavidyalaya',
    location: 'Wardha, Maharashtra',
    period: '2020 – 2023',
  },
]

export const certifications = [
  'Joy of Computing using Python — NPTEL',
  'Java Certification — Udemy',
  'AWS Certified Prompt Engineer — AWS',
]

export const competencies = [
  'Problem-Solving',
  'Analytical Thinking',
  'Prompt Engineering',
  'Attention to Detail',
  'Quick Learner',
  'Team Collaboration',
  'Adaptability',
  'Communication',
  'Debugging',
]
