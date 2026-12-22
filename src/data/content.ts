export const profile = {
  name: 'DEVA DHANISH V',
  role: 'Aspiring Cybersecurity Engineer | AI & Technology Enthusiast',
  tagline: 'Exploring Technology. Building Skills. Securing the Future.',
  college: 'KPR Institute of Engineering and Technology, Coimbatore',
  linkedin: 'https://linkedin.com/in/devadhanishv',
  github: 'https://github.com/devadhanishv',
  resumeUrl: '/resume.pdf',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Activities', href: '#activities' },
  { label: 'Contact', href: '#contact' },
];

export const typingRoles = [
  'Cybersecurity Explorer',
  'AI & ML Enthusiast',
  'Python Learner',
  'Tech Club Member',
  'Future Security Engineer',
];

export const aboutParagraphs = [
  "I'm DEVA DHANISH V, a first-year B.E. Computer Science and Engineering student specializing in Cyber Security at KPR Institute of Engineering and Technology, Coimbatore.",
  "I'm passionate about cybersecurity, ethical hacking, artificial intelligence and emerging technologies.",
  "I'm continuously developing my technical knowledge through online courses, technical events, hands-on projects and collaborative learning experiences.",
  'My goal is to strengthen my programming, problem-solving and technical skills while exploring innovative solutions to real-world challenges.',
];

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
  score?: string;
  current?: boolean;
};

export const education: EducationItem[] = [
  {
    title: 'B.E. CSE Cyber Security',
    institution: 'KPR Institute of Engineering and Technology, Coimbatore',
    period: '2026 – 2030',
    current: true,
  },
  {
    title: 'Class XII',
    institution: 'Bharath Vidhya Nikethan Matric Higher Secondary School, Mettupalayam',
    period: '2026',
    score: '93%',
  },
  {
    title: 'Class X',
    institution: 'Bharath Vidhya Nikethan Matric Higher Secondary School, Mettupalayam',
    period: '2024',
    score: '92%',
  },
];

export type Skill = { name: string; level: string; icon: string };

export const skills: Skill[] = [
  { name: 'Python Programming', level: 'Basic', icon: 'Code2' },
  { name: 'Cybersecurity Fundamentals', level: 'Building Foundations', icon: 'ShieldCheck' },
  { name: 'Artificial Intelligence', level: 'Foundational Learning', icon: 'Brain' },
  { name: 'Machine Learning', level: 'Foundational Learning', icon: 'Cpu' },
  { name: 'MS Office', level: 'Working Knowledge', icon: 'FileSpreadsheet' },
  { name: 'Google Workspace', level: 'Working Knowledge', icon: 'Folders' },
  { name: 'Canva', level: 'Design Basics', icon: 'Palette' },
  { name: 'Basic CAD', level: 'Beginner', icon: 'Box' },
  { name: 'Engineering Drawing', level: 'Beginner', icon: 'PencilRuler' },
];

export type Project = {
  title: string;
  subtitle: string;
  points: string[];
  image: string;
  icon: string;
};

export const projects: Project[] = [
  {
    title: 'Automatic Street Light',
    subtitle: 'School Mini Project',
    points: [
      'Built a school mini project using an LDR sensor.',
      'Learned basic sensor and circuit concepts hands-on.',
      'Discovered how simple electronics can automate everyday tasks.',
    ],
    image: '/images/street-light.svg',
    icon: 'Lightbulb',
  },
  {
    title: 'Project Expo 2026 – KPRIET',
    subtitle: 'Campus Exhibition Visit',
    points: [
      'Explored interdisciplinary engineering prototypes.',
      'Interacted with student project teams across departments.',
      'Learned about problem identification, design and teamwork.',
    ],
    image: '/images/project-expo.svg',
    icon: 'Telescope',
  },
  {
    title: "E-Summit '26",
    subtitle: 'Techkathon 2K26 Participant',
    points: [
      "Participated in Techkathon 2K26 during E-Summit '26.",
      'Gained exposure to technical problem-solving.',
      'Explored technology-based solutions to real challenges.',
    ],
    image: '/images/e-summit.svg',
    icon: 'Zap',
  },
];

export type Certificate = { title: string; category: CertificateCategory };
export type CertificateCategory = 'AI & Technology' | 'Cybersecurity & Emerging Technology' | 'Technical Events' | 'Professional Development';

export const certificateCategories: CertificateCategory[] = [
  'AI & Technology',
  'Cybersecurity & Emerging Technology',
  'Technical Events',
  'Professional Development',
];

export const certificates: Certificate[] = [
  { title: 'MATLAB Onramp – MathWorks', category: 'AI & Technology' },
  { title: 'Machine Learning Onramp – MathWorks', category: 'AI & Technology' },
  { title: 'Cisco Introduction to Modern AI', category: 'AI & Technology' },
  { title: 'Skillmed', category: 'AI & Technology' },
  { title: 'Cisco Introduction to Cyber Security', category: 'Cybersecurity & Emerging Technology' },
  { title: 'Cisco Introduction to Internet of Things', category: 'Cybersecurity & Emerging Technology' },
  { title: 'AWS Training and Certification', category: 'Technical Events' },
  { title: "Techkathon '2K26", category: 'Technical Events' },
  {
    title: 'SkillMed – ISO 13485:2016 Quality Management System for Medical Devices',
    category: 'Professional Development',
  },
  {
    title: 'Hands-Only CPR Participation Certificate – American Heart Association',
    category: 'Professional Development',
  },
];

export const activities = [
  { title: 'Hockey – School Team Member', detail: '2021 – 2023', icon: 'Trophy' },
  { title: 'District-Level Hockey Tournament Participant', detail: 'Represented school hockey team', icon: 'Medal' },
  { title: 'Badminton – Recreational Player', detail: 'Casual play for fitness and fun', icon: 'Target' },
  { title: 'Member – Sangamam Club, KPRIET', detail: 'Active club participation', icon: 'Users' },
  { title: 'Member – Ignitrron Club, KPRIET', detail: 'Technical club membership', icon: 'Flame' },
  { title: 'Volunteer – First-Year Orientation / College Events', detail: 'Volunteered at campus events', icon: 'HeartHandshake' },
];

export const strengths = [
  { name: 'Problem Solving', icon: 'Puzzle' },
  { name: 'Teamwork', icon: 'Users' },
  { name: 'Communication', icon: 'MessageSquare' },
  { name: 'Continuous Learning', icon: 'GraduationCap' },
];

export const languages = ['Tamil', 'English'];
