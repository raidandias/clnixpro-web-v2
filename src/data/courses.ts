interface Course {
  id: string;
  cover: string;
  title: string;
  description: string;
  category?:
    | 'UI/UX Design'
    | 'Frontend'
    | 'Backend'
    | 'Mobile apps'
    | 'Data Science'
    | 'Machine Learning'
    | 'Marketing'
    | 'Security';
  duration: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  rating?: number;
  tools?: {
    name: string;
    icon: string;
  }[];
  author: {
    name: string;
    picture: string;
  };
}

export const courses: Course[] = [
  {
    id: '0',
    cover: '/img/ui/18.png',
    category: 'UI/UX Design',
    title: 'Learn Figma for Beginners',
    description:
      'Learn how to design a beautiful and engaging mobile app with Figma.',
    duration: '2h 11m',
    level: 'beginner',
    rating: 4.6,
    tools: [
      {
        name: 'Figma',
        icon: 'logos:figma',
      },
      {
        name: 'Sketch',
        icon: 'logos:sketch',
      },
      {
        name: 'Illustrator',
        icon: 'logos:adobe-illustrator',
      },
    ],
    author: {
      name: 'Devon Barns',
      picture: '/img/avatars/14.svg',
    },
  },
  {
    id: '1',
    cover: '/img/ui/19.png',
    category: 'Frontend',
    title: 'Learn Web Development with HTML and CSS',
    description:
      'Master the basics of web development and create stunning web pages using HTML and CSS.',
    duration: '2h 30m',
    level: 'beginner',
    rating: 4.7,
    tools: [
      {
        name: 'HTML',
        icon: 'logos:html-5',
      },
      {
        name: 'CSS',
        icon: 'logos:css-3',
      },
    ],
    author: {
      name: 'Sophia Miller',
      picture: '/img/avatars/5.svg',
    },
  },
  {
    id: '2',
    cover: '/img/ui/20.png',
    category: 'Frontend',
    title: 'JavaScript Fundamentals',
    description:
      'Get started with JavaScript and learn how to add interactivity to your websites.',
    duration: '3h 15m',
    level: 'beginner',
    rating: 4.5,
    tools: [
      {
        name: 'HTML',
        icon: 'logos:html-5',
      },
      {
        name: 'CSS',
        icon: 'logos:css-3',
      },
      {
        name: 'JavaScript',
        icon: 'logos:javascript',
      },
    ],
    author: {
      name: 'Chris Roberts',
      picture: '/img/avatars/8.svg',
    },
  },
  {
    id: '3',
    cover: '/img/ui/21.png',
    category: 'Frontend',
    title: 'Responsive Web Design',
    description:
      'Create responsive websites that adapt to various screen sizes and devices.',
    duration: '2h 50m',
    level: 'intermediate',
    rating: 3.2,
    tools: [
      {
        name: 'Tailwind CSS',
        icon: 'logos:tailwindcss-icon',
      },
      {
        name: 'Bootstrap',
        icon: 'logos:bootstrap',
      },
      {
        name: 'Bulma',
        icon: 'logos:bulma',
      },
    ],
    author: {
      name: 'Elena Rodriguez',
      picture: '/img/avatars/10.svg',
    },
  },
  {
    id: '4',
    cover: '/img/ui/22.png',
    category: 'Backend',
    title: 'Python Programming for Beginners',
    description:
      'Learn the fundamentals of Python and start your journey in programming.',
    duration: '2h 20m',
    level: 'beginner',
    rating: 4.6,
    tools: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'MySql',
        icon: 'logos:mysql-icon',
      },
    ],
    author: {
      name: 'David Walker',
      picture: '/img/avatars/7.svg',
    },
  },
  {
    id: '5',
    cover: '/img/ui/23.png',
    category: 'Data Science',
    title: 'Introduction to Data Science',
    description:
      'Explore the world of data science and learn to analyze and visualize data.',
    duration: '2h 45m',
    level: 'intermediate',
    rating: 4.5,
    tools: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Jupyter Notebook',
        icon: 'logos:jupyter',
      },
    ],
    author: {
      name: 'Olivia Turner',
      picture: '/img/avatars/9.svg',
    },
  },
  {
    id: '6',
    cover: '/img/ui/24.png',
    category: 'Marketing',
    title: 'Digital Marketing Strategies',
    description:
      'Discover effective digital marketing strategies to promote your business online.',
    duration: '3h 5m',
    level: 'intermediate',
    rating: 4.7,
    tools: [
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
    ],
    author: {
      name: 'Emily Foster',
      picture: '/img/avatars/12.svg',
    },
  },
  {
    id: '7',
    cover: '/img/ui/25.png',
    category: 'Mobile apps',
    title: 'Mobile App Development with React Native',
    description:
      'Build cross-platform mobile apps using React Native and JavaScript.',
    duration: '3h 30m',
    level: 'intermediate',
    rating: 4.6,
    tools: [
      {
        name: 'React Native',
        icon: 'logos:react',
      },
      {
        name: 'Android',
        icon: 'logos:android-icon',
      },
    ],
    author: {
      name: 'Daniel Clark',
      picture: '/img/avatars/11.svg',
    },
  },
  {
    id: '8',
    cover: '/img/ui/26.png',
    category: 'Machine Learning',
    title: 'Advanced Machine Learning',
    description:
      'Take your machine learning skills to the next level with advanced algorithms and techniques.',
    duration: '4h 15m',
    level: 'advanced',
    rating: 5.0,
    tools: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'Supabase',
        icon: 'logos:supabase-icon',
      },
    ],
    author: {
      name: 'Liam Mitchell',
      picture: '/img/avatars/20.svg',
    },
  },
  {
    id: '9',
    cover: '/img/ui/27.png',
    category: 'UI/UX Design',
    title: 'UX/UI Design Principles',
    description:
      'Learn the fundamentals of user experience and user interface design for web and mobile applications.',
    duration: '2h 55m',
    level: 'intermediate',
    rating: 4.8,
    tools: [
      {
        name: 'Figma',
        icon: 'logos:figma',
      },
      {
        name: 'Sketch',
        icon: 'logos:sketch',
      },
      {
        name: 'Illustrator',
        icon: 'logos:adobe-illustrator',
      },
    ],
    author: {
      name: 'Nina Baker',
      picture: '/img/avatars/26.svg',
    },
  },
  {
    id: '10',
    cover: '/img/ui/28.png',
    category: 'Security',
    title: 'Cybersecurity Fundamentals',
    description:
      'Gain a basic understanding of cybersecurity concepts, threats, and best practices.',
    duration: '2h 10m',
    level: 'beginner',
    rating: 4.4,
    tools: [
      {
        name: 'Linux',
        icon: 'logos:linux-tux',
      },
      {
        name: 'Kubernetes',
        icon: 'logos:kubernetes',
      },
      {
        name: 'Docker',
        icon: 'logos:docker-icon',
      },
    ],
    author: {
      name: 'Alex Martinez',
      picture: '/img/avatars/16.svg',
    },
  },
];
