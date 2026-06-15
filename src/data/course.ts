interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  chapters: {
    id: string;
    title: string;
    description: string;
    pricing: 'free' | 'premium';
    duration?: string;
    challenges: {
      id: string;
      chapterId?: string;
      title: string;
      description: string;
      url: string;
      completed: boolean;
      duration?: string;
    }[];
  }[];
  author: {
    name: string;
    picture: string;
  };
  downloads?: {
    free: {
      id: string;
      type: 'file' | 'link' | 'repository' | 'code' | 'image';
      title: string;
      url?: string;
      size?: string;
    }[];
    premium: {
      id: string;
      type: 'file' | 'link' | 'repository' | 'code' | 'image';
      title: string;
      url?: string;
      size?: string;
    }[];
  };
  comments?: {
    id: string;
    user: {
      name: string;
      picture: string;
      date: string;
      content: string;
    };
    author: {
      name: string;
      picture: string;
      date: string;
      content: string;
    };
  }[];
  reviews?: {
    id: string;
    date: string;
    title: string;
    course: string;
    content: string;
    rating: number;
    user: {
      name: string;
      picture: string;
      role: string;
    };
  }[];
}

export const course: Course = {
  id: '1',
  title: 'Javascript Fundamentals',
  description:
    'This course is designed with hands-on exercises, real-world examples, and expert guidance to ensure you gain practical experience alongside theoretical knowledge.',
  duration: '2h 33m',
  level: 'beginner',
  chapters: [
    {
      id: '1',
      title: 'Introduction',
      description:
        'Learn the fundamentals of Javascript and how to build a simple Javascript application',
      pricing: 'free',
      duration: '18:56',
      challenges: [
        {
          id: '1',
          chapterId: '1',
          title: 'Goals and objectives',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '6:12',
        },
        {
          id: '2',
          chapterId: '1',
          title: 'Prerequisites',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '5:31',
        },
        {
          id: '3',
          chapterId: '1',
          title: 'Exercise types',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '7:11',
        },
      ],
    },
    {
      id: '2',
      title: 'The need for scripting',
      description:
        'Learn the fundamentals of Javascript and how to build a simple Javascript application',
      pricing: 'free',
      duration: '28:56',
      challenges: [
        {
          id: '4',
          chapterId: '2',
          title: 'Scripting overview',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '7:21',
        },
        {
          id: '5',
          chapterId: '2',
          title: 'What can Javascript do',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '3:19',
        },
        {
          id: '6',
          chapterId: '2',
          title: 'Browser compatibility',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '5:07',
        },
        {
          id: '7',
          chapterId: '2',
          title: 'Javascript-based languages',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '4:32',
        },
        {
          id: '8',
          chapterId: '2',
          title: 'Web-based languages',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '8:46',
        },
      ],
    },
    {
      id: '3',
      title: 'Hello world',
      description:
        'Learn the fundamentals of Javascript and how to build a simple Javascript application',
      pricing: 'premium',
      duration: '26:25',
      challenges: [
        {
          id: '9',
          chapterId: '3',
          title: 'Writing Hello World to the screen',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '3:21',
        },
        {
          id: '10',
          chapterId: '3',
          title: 'Adding Javascript to an HTML page',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '6:42',
        },
        {
          id: '11',
          chapterId: '3',
          title: 'Using Javascript in the head tag',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '5:28',
        },
        {
          id: '12',
          chapterId: '3',
          title: 'Using Javascript with an HTML element',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '3:12',
        },
        {
          id: '13',
          chapterId: '3',
          title: 'Linking to an external script',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '7:42',
        },
      ],
    },
    {
      id: '4',
      title: 'Javascript basics',
      description:
        'Learn the fundamentals of Javascript and how to build a simple Javascript application',
      pricing: 'premium',
      duration: '40:34',
      challenges: [
        {
          id: '14',
          chapterId: '4',
          title: 'Understanding Javascript',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '3:11',
        },
        {
          id: '15',
          chapterId: '4',
          title: 'Writing Javascript',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '4:34',
        },
        {
          id: '16',
          chapterId: '4',
          title: 'Adding comments',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '4:56',
        },
        {
          id: '17',
          chapterId: '4',
          title: 'Javascript statements',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '7:49',
        },
        {
          id: '18',
          chapterId: '4',
          title: 'Javascript objects and properties',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '4:11',
        },
        {
          id: '19',
          chapterId: '4',
          title: 'Javascript methods',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '5:28',
        },
        {
          id: '20',
          chapterId: '4',
          title: 'Javascript functions',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '4:14',
        },
        {
          id: '21',
          chapterId: '4',
          title: 'Javascript operators',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '6:11',
        },
      ],
    },
    {
      id: '5',
      title: 'Javascript events',
      description:
        'Learn the fundamentals of Javascript and how to build a simple Javascript application',
      pricing: 'premium',
      duration: '37:06',
      challenges: [
        {
          id: '22',
          chapterId: '5',
          title: 'Parameters and the this keyword',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '6:56',
        },
        {
          id: '23',
          chapterId: '5',
          title: 'Page load events',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '6:23',
        },
        {
          id: '24',
          chapterId: '5',
          title: 'Form events',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-3.mp4',
          completed: false,
          duration: '5:49',
        },
        {
          id: '25',
          chapterId: '5',
          title: 'Mouse events',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning.mp4',
          completed: false,
          duration: '8:17',
        },
        {
          id: '26',
          chapterId: '5',
          title: 'Common events and event handlers',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eadem nunc mea adversum te oratio est. Nisi autem rerum natura perspecta erit, nullo modo poterimus sensuum iudicia defendere. Habes, inquam, Cato, formam eorum, de quibus loquor, philosophorum. Qui non moveatur et offensione turpitudinis et comprobatione honestatis? Duo Reges: constructio interrete. Illud dico, ea, quae dicat, praeclare inter se cohaerere. Ne amores quidem sanctos a sapiente.',
          url: '/img/video/learning-2.mp4',
          completed: false,
          duration: '9:41',
        },
      ],
    },
  ],
  author: {
    name: 'Maya Piretti',
    picture: '/img/avatars/2.svg',
  },
  downloads: {
    free: [
      {
        id: '1',
        type: 'file',
        title: 'presentation.pdf',
        size: '3.7MB',
      },
      {
        id: '2',
        type: 'repository',
        title: 'Simple js starter',
        url: 'https://github.com',
      },
      {
        id: '3',
        type: 'repository',
        title: 'Course examples',
        url: 'https://github.com',
      },
    ],
    premium: [
      {
        id: '4',
        type: 'file',
        title: 'utilities.js',
        size: '0.12KB',
      },
      {
        id: '5',
        type: 'file',
        title: 'api-methods.js',
        size: '0.31KB',
      },
      {
        id: '6',
        type: 'file',
        title: 'javascript_cheatsheet.pdf',
        size: '8.2MB',
      },
    ],
  },
  comments: [
    {
      id: '1',
      user: {
        name: 'Howard Stern',
        picture: '/img/avatars/20.svg',
        date: '3:34 PM',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
      },
      author: {
        name: 'Maya Piretti',
        picture: '/img/avatars/2.svg',
        date: '3:59 PM',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
      },
    },
    {
      id: '2',
      user: {
        name: 'John Baxter',
        picture: '/img/avatars/11.svg',
        date: '11:28 1M',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
      },
      author: {
        name: 'Maya Piretti',
        picture: '/img/avatars/2.svg',
        date: '11:37 AM',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
      },
    },
  ],
  reviews: [
    {
      id: '1',
      date: 'October 22, 2023',
      title: 'Great and complete course',
      course: 'Javascript Fundamentals',
      content:
        'There‘s not much to say about Css Ninja‘s design services that hasn‘t been said already. There‘s a reason they‘re so highly rated. The designs I ordered were so impeccable that I wondered why I‘d hire people for that in my own company. Simply amazing!',
      rating: 5,
      user: {
        name: 'Howard Stern',
        picture: '/img/avatars/20.svg',
        role: 'CEO at Acme Inc.',
      },
    },
    {
      id: '2',
      date: 'August 12, 2023',
      title: 'Very fun but a bit hard!',
      course: 'Javascript Fundamentals',
      content:
        'There‘s not much to say about Css Ninja‘s design services that hasn‘t been said already. There‘s a reason they‘re so highly rated. The designs I ordered were so impeccable that I wondered why I‘d hire people for that in my own company. Simply amazing!',
      rating: 4,
      user: {
        name: 'Clarissa Miller',
        picture: '/img/avatars/5.svg',
        role: 'Project Manager',
      },
    },
    {
      id: '3',
      date: 'June 14, 2023',
      title: 'Thank you very much!',
      course: 'Javascript Fundamentals',
      content:
        'There‘s not much to say about Css Ninja‘s design services that hasn‘t been said already. There‘s a reason they‘re so highly rated. The designs I ordered were so impeccable that I wondered why I‘d hire people for that in my own company. Simply amazing!',
      rating: 5,
      user: {
        name: 'John Baxter',
        picture: '/img/avatars/11.svg',
        role: 'Junior Frontend Developer',
      },
    },
    {
      id: '4',
      date: 'June 2, 2023',
      title: 'A well written and complete course',
      course: 'Javascript Fundamentals',
      content:
        'There‘s not much to say about Css Ninja‘s design services that hasn‘t been said already. There‘s a reason they‘re so highly rated. The designs I ordered were so impeccable that I wondered why I‘d hire people for that in my own company. Simply amazing!',
      rating: 5,
      user: {
        name: 'Anna Lopez',
        picture: '/img/avatars/24.svg',
        role: 'Tech Instructor',
      },
    },
  ],
};
