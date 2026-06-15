export const task: {
  title: string;
  description: string;
  project: {
    image: string;
    title: string;
    deadline: string;
  };
  subtasks: {
    title: string;
    description: string;
    deadline: string;
    items: {
      title: string;
      completed: boolean;
    }[];
    assignee: {
      picture: string;
      name: string;
      role: string;
      flag: string;
    };
  }[];
} = {
  title: 'Design and build process related interfaces',
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Istic sum, inquit. Haec dicuntur inconstantissime. Hunc vos beatum; Illud non continuo, ut aeque incontentae. Bork Minime vero, inquit ille, consentit.',
  project: {
    image: '/img/ui/11.png',
    title: 'Project Management App',
    deadline: 'November 27, 2023',
  },
  subtasks: [
    {
      title: 'Improve design consistency',
      description:
        'Make sure everything follows the previously made designs and the branding guidelines. Check every element for consistency.',
      deadline: 'October 19, 2023',
      items: [
        {
          title: 'Fix all border radius',
          completed: true,
        },
        {
          title: 'Set primary color to indigo',
          completed: true,
        },
        {
          title: 'Remove the old button component',
          completed: true,
        },
        {
          title: 'Change font family to Poppins',
          completed: false,
        },
        {
          title: 'Double check all the icons',
          completed: false,
        },
      ],
      assignee: {
        picture: '/img/avatars/11.svg',
        name: 'John Baxter',
        role: 'UI/UX Designer',
        flag: 'us',
      },
    },
    {
      title: 'Build the Kanban board',
      description:
        'Build a complete Kanban board layout with Drag & Drop functionnality and customizable columns.',
      deadline: 'October 26, 2023',
      items: [
        {
          title: 'Build Kanban layout',
          completed: true,
        },
        {
          title: 'Build Kanban column',
          completed: true,
        },
        {
          title: 'Build Kanban card',
          completed: false,
        },
        {
          title: 'Implement Drag & Drop',
          completed: false,
        },
        {
          title: 'Implement dynamic columns',
          completed: false,
        },
      ],
      assignee: {
        picture: '/img/avatars/3.svg',
        name: 'Clark Smith',
        role: 'Frontend Developer',
        flag: 'us',
      },
    },
    {
      title: 'Implement kanban board backend',
      description:
        'Design and implement database tables for Kanban based on provided spec. Make sure to follow the best practices.',
      deadline: 'October 23, 2023',
      items: [
        {
          title: 'Design database tables',
          completed: true,
        },
        {
          title: 'Test database tables',
          completed: false,
        },
        {
          title: 'Implement database tables',
          completed: false,
        },
        {
          title: 'Implement ORM functions',
          completed: false,
        },
        {
          title: 'Build API endpoints',
          completed: false,
        },
      ],
      assignee: {
        picture: '/img/avatars/18.svg',
        name: 'Eddie Carpiano',
        role: 'Backend Developer',
        flag: 'au',
      },
    },
    {
      title: 'Build the project wizard',
      description:
        'Project creation should be done through a multi-step wizard. Implement the wizard layout and the logic from the spec.',
      deadline: 'November 8, 2023',
      items: [
        {
          title: 'Build wizard layout',
          completed: true,
        },
        {
          title: 'Build wizard steps',
          completed: true,
        },
        {
          title: 'Implement form validation',
          completed: true,
        },
        {
          title: 'Implement error handling',
          completed: true,
        },
        {
          title: 'Finalize form submission',
          completed: false,
        },
      ],
      assignee: {
        picture: '/img/avatars/24.svg',
        name: 'Anna Lopez',
        role: 'Frontend Developer',
        flag: 'es',
      },
    },
    {
      title: 'Create project API endpoint',
      description:
        'Build an API endpoint for project creation. Make sure to follow the best practices for RESTful APIs.',
      deadline: 'November 4, 2023',
      items: [
        {
          title: 'Design database tables',
          completed: true,
        },
        {
          title: 'Test database tables',
          completed: false,
        },
        {
          title: 'Implement database tables',
          completed: false,
        },
        {
          title: 'Implement ORM functions',
          completed: false,
        },
        {
          title: 'Build API endpoints',
          completed: false,
        },
      ],
      assignee: {
        picture: '/img/avatars/15.svg',
        name: 'Josh Meyers',
        role: 'Backend Developer',
        flag: 'ca',
      },
    },
    {
      title: 'Edit project modal component',
      description:
        'Project info should be editable through a modal dialog that pops when the edit button is clicked.',
      deadline: 'November 15, 2023',
      items: [
        {
          title: 'Build modal component',
          completed: true,
        },
        {
          title: 'Load data from API',
          completed: true,
        },
        {
          title: 'Implement form validation',
          completed: false,
        },
        {
          title: 'Implement error handling',
          completed: false,
        },
        {
          title: 'Finalize form submission',
          completed: false,
        },
      ],
      assignee: {
        picture: '/img/avatars/26.svg',
        name: 'Dorothy Unsworth',
        role: 'Frontend Developer',
        flag: 'us',
      },
    },
  ],
};
