import type { Task } from '@/types';

export const projects: {
  image: string;
  title: string;
  activity: string;
  status: 'Approved' | 'Overdue' | 'New';
  budget: string;
  company: string;
  progress: {
    stage: string;
    percentage: string;
  };
  users: string[];
}[] = [
  {
    image: '/img/ui/1.png',
    title: ' Project management app',
    status: 'Approved',
    activity: 'Updated 2d ago',
    company: 'Airbnb',
    budget: '42.3K',
    progress: {
      stage: '38 tasks remaining',
      percentage: '60',
    },
    users: [
      '/img/avatars/3.svg',
      '/img/avatars/21.svg',
      '/img/avatars/8.svg',
      '/img/avatars/12.svg',
      '/img/avatars/6.svg',
    ],
  },
  {
    image: '/img/ui/2.png',
    title: ' UX design app',
    status: 'Overdue',
    activity: 'Updated 3d ago',
    company: 'Atlassian',
    budget: '26.9K',
    progress: {
      stage: '93 tasks remaining',
      percentage: '27',
    },
    users: ['/img/avatars/16.svg', '/img/avatars/10.svg'],
  },
  {
    image: '/img/ui/3.png',
    title: ' Music Player app',
    status: 'Approved',
    activity: 'Updated 3d ago',
    company: 'Uber',
    budget: '14.8K',
    progress: {
      stage: '44 tasks remaining',
      percentage: '58',
    },
    users: [
      '/img/avatars/25.svg',
      '/img/avatars/17.svg',
      '/img/avatars/19.svg',
    ],
  },
  {
    image: '/img/ui/4.png',
    title: 'React JS design system',
    status: 'Approved',
    activity: 'Updated 5d ago',
    company: 'Airbnb',
    budget: '12.5K',
    progress: {
      stage: '12 tasks remaining',
      percentage: '90',
    },
    users: [
      '/img/avatars/14.svg',
      '/img/avatars/6.svg',
      '/img/avatars/13.svg',
      '/img/avatars/17.svg',
      '/img/avatars/20.svg',
    ],
  },
  {
    image: '/img/ui/5.png',
    title: 'Company brand book',
    status: 'New',
    activity: 'Updated a week ago',
    company: 'Heartman',
    budget: '7.8K',
    progress: {
      stage: '24 tasks remaining',
      percentage: '77',
    },
    users: ['/img/avatars/20.svg', '/img/avatars/12.svg', '/img/avatars/3.svg'],
  },
  {
    image: '/img/ui/6.png',
    title: 'Data visualisation app',
    status: 'New',
    activity: 'Updated 4d ago',
    company: 'Okano',
    budget: '11.2K',
    progress: {
      stage: '31 tasks remaining',
      percentage: '43',
    },
    users: ['/img/avatars/11.svg', '/img/avatars/15.svg'],
  },
  {
    image: '/img/ui/7.png',
    title: 'User driven content app',
    status: 'New',
    activity: 'Updated a week ago',
    company: 'Nitro',
    budget: '12.5K',
    progress: {
      stage: '29 tasks remaining',
      percentage: '67',
    },
    users: ['/img/avatars/24.svg', '/img/avatars/2.svg', '/img/avatars/8.svg'],
  },
  {
    image: '/img/ui/11.png',
    title: 'Inbound marketing website',
    status: 'Approved',
    activity: 'Updated 6d ago',
    company: 'Nitro',
    budget: '5.3K',
    progress: {
      stage: '16 tasks remaining',
      percentage: '88',
    },
    users: ['/img/avatars/10.svg', '/img/avatars/7.svg'],
  },
  {
    image: '/img/ui/9.png',
    title: 'Cosmetics eshop',
    status: 'New',
    activity: 'Updated a 2d ago',
    company: 'Slicer',
    budget: '15.8K',
    progress: {
      stage: '41 tasks remaining',
      percentage: '23',
    },
    users: [
      '/img/avatars/11.svg',
      '/img/avatars/13.svg',
      '/img/avatars/10.svg',
      '/img/avatars/14.svg',
    ],
  },
  {
    image: '/img/ui/10.png',
    title: 'Content management app',
    status: 'Approved',
    activity: 'Updated 6d ago',
    company: 'Nitro',
    budget: '19.5K',
    progress: {
      stage: '52 tasks remaining',
      percentage: '75',
    },
    users: [
      '/img/avatars/8.svg',
      '/img/avatars/17.svg',
      '/img/avatars/20.svg',
      '/img/avatars/23.svg',
    ],
  },
  {
    image: '/img/ui/12.png',
    title: 'Content publishing UI kit',
    status: 'New',
    activity: 'Updated a week ago',
    company: 'Okano',
    budget: '12.2K',
    progress: {
      stage: '34 tasks remaining',
      percentage: '52',
    },
    users: ['/img/avatars/6.svg', '/img/avatars/24.svg'],
  },
];

export const reviews: Task[] = [
  {
    title: 'Project documents review',
    due: '5 days remaining',
    progress: 82,
    members: [
      '/img/avatars/2.svg',
      '/img/avatars/24.svg',
      '/img/avatars/20.svg',
      '/img/avatars/16.svg',
      '/img/avatars/12.svg',
    ],
    subtaskCount: '7/9',
  },
  {
    title: 'Code review',
    due: '2 weeks remaining',
    progress: 24,
    members: ['/img/avatars/10.svg', '/img/avatars/1.svg'],
    subtaskCount: '2/10',
  },
  {
    title: 'ICO Presales Report',
    due: '1 month remaining',
    progress: 65,
    members: [
      '/img/avatars/3.svg',
      '/img/avatars/22.svg',
      '/img/avatars/24.svg',
    ],
    subtaskCount: '8/15',
  },
];
export const conception: Task[] = [
  {
    title: 'Ecommerce Platform',
    due: '3 days remaining',
    progress: 75,
    members: [
      '/img/avatars/14.svg',
      '/img/avatars/21.svg',
      '/img/avatars/25.svg',
      '/img/avatars/14.svg',
      '/img/avatars/21.svg',
      '/img/avatars/23.svg',
      '/img/avatars/11.svg',
      '/img/avatars/22.svg',
    ],
    subtaskCount: '13/24',
  },
  {
    title: ' Icon Set Design',
    due: '5 days remaining',
    progress: 92,
    members: ['/img/avatars/2.svg', '/img/avatars/11.svg'],
    subtaskCount: '7/8',
  },
  {
    title: 'Website Concept',
    due: '3 weeks remaining',
    progress: 15,
    members: ['/img/avatars/13.svg'],
    subtaskCount: '3/43',
  },
];
export const ideas: Task[] = [
  {
    title: 'Cryptocurrency Social Platform',
    due: 'No Due Date',
    progress: 20,
    members: ['/img/avatars/16.svg', '/img/avatars/18.svg'],
    subtaskCount: '2/10',
  },
];

export const files: {
  image: string;
  fileType: 'Word' | 'Illustrator' | 'Zip' | 'Jpeg';
  title: string;
  size: string;
}[] = [
  {
    image: '/img/avatars/10.svg',
    title: 'Budget Notes',
    size: '75KB',
    fileType: 'Word',
  },
  {
    image: '/img/avatars/11.svg',
    title: 'Website Prototype',
    size: '7MB',
    fileType: 'Illustrator',
  },
  {
    image: '/img/avatars/12.svg',
    title: 'App Master Layout',
    size: '43MB',
    fileType: 'Zip',
  },
  {
    image: '/img/avatars/19.svg',
    title: 'Account component screenshot',
    size: '17KB',
    fileType: 'Jpeg',
  },
  {
    image: '/img/avatars/24.svg',
    title: 'Operations Report',
    size: '145',
    fileType: 'Word',
  },
];

export const activities: {
  image: string;
  title: string;
  time: string;
}[] = [
  {
    image: '/img/avatars/10.svg',
    title: 'Kendra Wilson has completed the Website Review task.',
    time: 'Just now',
  },
  {
    image: '/img/avatars/12.svg',
    title: 'Helen Miller created a new task.',
    time: '3 hours ago',
  },
  {
    image: '/img/avatars/2.svg',
    title: 'Maya Piretti has joined the team.',
    time: '5 hours ago',
  },
  {
    image: '/img/avatars/24.svg',
    title: 'Anna Lopez created a new task.',
    time: '6 hours ago',
  },
  {
    image: '/img/avatars/20.svg',
    title: 'Howard Stern has completed the chatbot task.',
    time: 'Yesterday',
  },
  {
    image: '/img/avatars/12.svg',
    title: 'Helen Miller has joined the team.',
    time: '5 days ago',
  },
];
