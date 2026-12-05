export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'upcoming' | 'past';
  description: string;
  speakers?: string[];
  attendees?: number;
  capacity?: number;
  tags?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: 'Completed' | 'In Progress';
  demoUrl?: string;
  githubUrl?: string;
}

export interface ExecutiveItem {
  id: string;
  name: string;
  position: string;
  bio: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FEATURES = [
  {
    id: '1',
    icon: 'code-slash-outline',
    title: 'Technical Workshops',
    description: 'Hands-on learning experiences with cutting-edge tools and frameworks.',
  },
  {
    id: '2',
    icon: 'people-outline',
    title: 'Networking Events',
    description: 'Connect with tech industry leaders, alumni, and fellow innovators.',
  },
  {
    id: '3',
    icon: 'calendar-outline',
    title: 'Regular Meetups',
    description: 'Weekly tech sessions to discuss emerging trends and share projects.',
  },
  {
    id: '4',
    icon: 'trophy-outline',
    title: 'Hackathons',
    description: 'Showcase your skills in competitive hackathons with prizes.',
  },
];

export const EVENTS: EventItem[] = [
  {
    id: '1',
    title: 'Hackathon 2024: Build for Zambia',
    date: 'March 15, 2024',
    time: '9:00 AM - 5:00 PM',
    location: 'Computer Science Building, UNZA',
    type: 'upcoming',
    description: '24-hour coding challenge bringing together students to build innovative tech solutions for local communities.',
    speakers: ['Dr. John Mwansa', 'Sarah Chen (Google)', 'Prof. Alice Banda'],
    attendees: 87,
    capacity: 120,
    tags: ['Hackathon', 'AI', 'Cloud', 'Prizes'],
  },
  {
    id: '2',
    title: 'AI & Machine Learning Study Jam',
    date: 'April 2, 2024',
    time: '2:00 PM - 5:00 PM',
    location: 'Main Campus Lab 3',
    type: 'upcoming',
    description: 'Hands-on introductory workshop into neural networks, PyTorch, and deploying models with Python.',
    speakers: ['Chibwanta Jake Mukonka', 'Kelvin Phiri'],
    attendees: 64,
    capacity: 80,
    tags: ['Machine Learning', 'Python', 'Hands-on'],
  },
  {
    id: '3',
    title: 'Tech Career Pathways & Resume Review',
    date: 'January 25, 2024',
    time: '3:00 PM - 6:00 PM',
    location: 'Graduation Hall',
    type: 'past',
    description: 'Alumni working in top global and local tech companies share their career navigation tips and review resumes.',
    speakers: ['UCS Alumni Panel', 'Hellen Zulu'],
    attendees: 110,
    capacity: 110,
    tags: ['Career', 'Networking', 'Alumni'],
  },
  {
    id: '4',
    title: 'Cybersecurity Fundamentals & CTF',
    date: 'November 18, 2023',
    time: '10:00 AM - 4:00 PM',
    location: 'CS Lab 1',
    type: 'past',
    description: 'Capture-the-flag competition covering network security, penetration testing, and ethical hacking.',
    speakers: ['Faith Selita Nambule'],
    attendees: 55,
    capacity: 60,
    tags: ['Cybersecurity', 'CTF', 'Defense'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '1',
    title: 'SkillForge',
    description: 'A mobile learning application for computer science students to access verified academic resources and master coding.',
    tags: ['React Native', 'Firebase', 'Mobile'],
    status: 'Completed',
    demoUrl: 'https://skillforge-01185.web.app/',
    githubUrl: 'https://github.com/University-of-Zambia-Computer-Soceity',
  },
  {
    id: '2',
    title: 'AI Study Assistant',
    description: 'Intelligent university course companion using NLP to generate interactive flashcards, practice questions, and lecture summaries.',
    tags: ['Python', 'TensorFlow', 'FastAPI'],
    status: 'In Progress',
    demoUrl: 'https://github.com/University-of-Zambia-Computer-Soceity',
  },
  {
    id: '3',
    title: 'Campus Navigator & Events Platform',
    description: 'Interactive map and live notification service helping UNZA students navigate campus buildings and track event schedules.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL'],
    status: 'In Progress',
  },
];

export const EXECUTIVES: ExecutiveItem[] = [
  {
    id: '1',
    name: 'Chibwanta Jake Mukonka',
    position: 'President',
    bio: 'Computer Science final year student with a passion for systems engineering, AI and distributed architectures.',
    email: 'cjmukonka@gmail.com',
    linkedin: 'https://linkedin.com/in/chibwanta-mukonka',
    github: 'https://github.com/JakeSparrow1',
  },
  {
    id: '2',
    name: 'Hellen Zulu',
    position: 'Vice President',
    bio: 'Software Engineering student focused on modern web platforms, product leadership, and UI/UX engineering.',
    email: 'hellenzulu004@gmail.com',
    linkedin: 'https://linkedin.com/in/hellen-zulu',
    github: 'https://github.com/hellen004',
  },
  {
    id: '3',
    name: 'Nephas Gomezyani Kango',
    position: 'Secretary General',
    bio: 'Final-year student specializing in software engineering, backend systems, and cloud infrastructure.',
    email: 'nephaskango@gmail.com',
    linkedin: 'https://linkedin.com/in/nephas-kango',
    github: 'https://github.com/nephas10',
  },
  {
    id: '4',
    name: 'Faith Selita Nambule',
    position: 'Treasurer',
    bio: 'Final year cyber-security and networking student with extensive experience in project management and finance.',
    email: 'selitafn@gmail.com',
    linkedin: 'https://linkedin.com/in/faith-nambule',
    github: '#',
  },
  {
    id: '5',
    name: 'Enos Malunga',
    position: 'Events & Projects Coordinator',
    bio: 'Passionate organizer driving university hackathons, developer bootcamps, and cross-society partnerships.',
    email: 'enos@unza.cs',
    linkedin: '#',
    github: '#',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is the UNZA Computer Science Society (UCS)?',
    answer: 'UCS is the official student organization dedicated to fostering a community of tech enthusiasts, advancing digital skills, and creating career opportunities at the University of Zambia.',
  },
  {
    question: 'Can non-Computer Science students join?',
    answer: 'Absolutely! UCS welcomes all students passionate about software, cybersecurity, AI, product design, or technology in general.',
  },
  {
    question: 'How do I participate in hackathons & workshops?',
    answer: 'You can tap the Join / Sign Up button right from this app or browse our upcoming events to RSVP and secure your spot.',
  },
  {
    question: 'What career benefits do members receive?',
    answer: 'Members get access to mentorship from industry professionals, resume workshops, internship referrals, and hands-on portfolio-building projects.',
  },
];
