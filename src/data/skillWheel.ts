export interface SkillWheelItem {
  id: string
  title: string
  subtitle: string
  image: string
  gradient: string
}

export const skillWheelItems: SkillWheelItem[] = [
  {
    id: 'ai',
    title: 'AI & GenAI',
    subtitle: 'ChatGPT · Claude',
    image: '/public/Ai Icon.jpg',
    gradient: 'from-violet-600 to-fuchsia-600',
  },
  {
    id: 'java',
    title: 'Java',
    subtitle: 'Core · OOP · JDBC',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    id: 'python',
    title: 'Python',
    subtitle: 'Scripting · Automation',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    gradient: 'from-yellow-400 to-blue-600',
  },
  {
    id: 'spring',
    title: 'Spring Boot',
    subtitle: 'REST · Microservices',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
    gradient: 'from-green-500 to-emerald-700',
  },
  {
    id: 'react',
    title: 'ReactJS',
    subtitle: 'Frontend · UI',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    subtitle: 'Backend · APIs',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    gradient: 'from-lime-500 to-green-700',
  },
  {
    id: 'mongodb',
    title: 'MongoDB',
    subtitle: 'NoSQL · Data',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    gradient: 'from-green-600 to-teal-700',
  },
  {
    id: 'aws',
    title: 'AWS Cloud',
    subtitle: 'DevOps · Deploy',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'docker',
    title: 'Docker',
    subtitle: 'Containers · CI/CD',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    gradient: 'from-sky-400 to-blue-700',
  },
  {
    id: 'mysql',
    title: 'MySQL',
    subtitle: 'SQL · Database',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    gradient: 'from-blue-500 to-indigo-700',
  },
]
