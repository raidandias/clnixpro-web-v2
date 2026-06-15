interface Ticket {
  id: string;
  number: string;
  status: 'open' | 'closed';
  priority: 'low' | 'normal' | 'high';
  title: string;
  date: string;
  customer: { name: string; email: string; avatar: string };
  assignees: { name: string; level: number; avatar: string }[];
  meta?: {
    purchaseId: string;
  };
}

export const tickets: Ticket[] = [
  {
    id: '1',
    number: '#48615',
    status: 'open',
    priority: 'normal',
    title: 'Misdelivery of items not specified in order',
    date: 'October 21, 2023',
    customer: {
      avatar: '/img/avatars/10.svg',
      name: 'Kendra Wilson',
      email: 'kendraw@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/11.svg',
        name: 'Craig Fisher',
        level: 1,
      },
      {
        avatar: '/img/avatars/16.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
      {
        avatar: '/img/avatars/26.svg',
        name: 'Renata Soleggiato',
        level: 3,
      },
    ],
  },
  {
    id: '2',
    number: '#48614',
    status: 'open',
    priority: 'high',
    title: 'Cannot login to app from different computers',
    date: 'October 19, 2023',
    customer: {
      avatar: '/img/avatars/15.svg',
      name: 'Josh Meyers',
      email: 'joshmeyers@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/25.svg',
        name: 'Melany Wright',
        level: 1,
      },
      {
        avatar: '/img/avatars/11.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
      {
        avatar: '/img/avatars/13.svg',
        name: 'Mike Delano',
        level: 3,
      },
    ],
  },
  {
    id: '3',
    number: '#48613',
    status: 'open',
    priority: 'low',
    title: "Settings won't save when updated",
    date: 'October 18, 2023',
    customer: {
      avatar: '/img/avatars/20.svg',
      name: 'Howard Stern',
      email: 'howardstern@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/11.svg',
        name: 'Craig Fisher',
        level: 1,
      },
      {
        avatar: '/img/avatars/16.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
    ],
  },
  {
    id: '4',
    number: '#48612',
    status: 'open',
    priority: 'normal',
    title: "Settings won't save when updated",
    date: 'October 18, 2023',
    customer: {
      avatar: '/img/avatars/24.svg',
      name: 'Anna Lopez',
      email: 'annalopez@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/8.svg',
        name: 'John Baxter',
        level: 1,
      },
      {
        avatar: '/img/avatars/3.svg',
        name: 'ClarkSmith',
        level: 2,
      },
      {
        avatar: '/img/avatars/26.svg',
        name: 'Renata Soleggiato',
        level: 3,
      },
    ],
  },
  {
    id: '5',
    number: '#48611',
    status: 'open',
    priority: 'high',
    title: 'Billed two times for the same product',
    date: 'October 16, 2023',
    customer: {
      avatar: '/img/avatars/1.svg',
      name: 'John Hamond',
      email: 'johnham@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/8.svg',
        name: 'John Baxter',
        level: 1,
      },
      {
        avatar: '/img/avatars/3.svg',
        name: 'ClarkSmith',
        level: 2,
      },
      {
        avatar: '/img/avatars/26.svg',
        name: 'Renata Soleggiato',
        level: 3,
      },
    ],
  },
  {
    id: '6',
    number: '#48610',
    status: 'open',
    priority: 'low',
    title: 'Incorrect pricing on product page',
    date: 'October 12, 2023',
    customer: {
      avatar: '/img/avatars/23.svg',
      name: 'Michael Blair',
      email: 'mikeblair@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/11.svg',
        name: 'Craig Fisher',
        level: 1,
      },
      {
        avatar: '/img/avatars/16.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
    ],
  },
  {
    id: '7',
    number: '#48609',
    status: 'open',
    priority: 'normal',
    title: 'Error when deploying to production server',
    date: 'October 11, 2023',
    customer: {
      avatar: '/img/avatars/15.svg',
      name: 'Josh Meyers',
      email: 'joshmeyers@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/25.svg',
        name: 'Melany Wright',
        level: 1,
      },
      {
        avatar: '/img/avatars/11.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
      {
        avatar: '/img/avatars/13.svg',
        name: 'Mike Delano',
        level: 3,
      },
    ],
  },
  {
    id: '8',
    number: '#48608',
    status: 'open',
    priority: 'low',
    title: 'How can I overwrite default options?',
    date: 'October 11, 2023',
    customer: {
      avatar: '/img/avatars/24.svg',
      name: 'Anna Lopez',
      email: 'annalopez@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/8.svg',
        name: 'John Baxter',
        level: 1,
      },
      {
        avatar: '/img/avatars/3.svg',
        name: 'ClarkSmith',
        level: 2,
      },
    ],
  },
  {
    id: '9',
    number: '#48607',
    status: 'closed',
    priority: 'normal',
    title: 'Not able to send a message to a group',
    date: 'October 8, 2023',
    customer: {
      avatar: '/img/avatars/10.svg',
      name: 'Kendra Wilson',
      email: 'kendraw@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/11.svg',
        name: 'Craig Fisher',
        level: 1,
      },
      {
        avatar: '/img/avatars/16.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
      {
        avatar: '/img/avatars/26.svg',
        name: 'Renata Soleggiato',
        level: 3,
      },
    ],
  },
  {
    id: '10',
    number: '#48606',
    status: 'closed',
    priority: 'low',
    title: 'Items are duplicated when added to cart',
    date: 'October 7, 2023',
    customer: {
      avatar: '/img/avatars/14.svg',
      name: 'Ray Donovan',
      email: 'rdonovan@gmail.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/11.svg',
        name: 'Craig Fisher',
        level: 1,
      },
      {
        avatar: '/img/avatars/16.svg',
        name: 'Hermann Mayer',
        level: 2,
      },
      {
        avatar: '/img/avatars/26.svg',
        name: 'Renata Soleggiato',
        level: 3,
      },
    ],
  },
  {
    id: '11',
    number: '#48622',
    status: 'open',
    priority: 'high',
    title: 'Website login issue',
    date: 'October 30, 2023',
    customer: {
      avatar: '/img/avatars/13.svg',
      name: 'Ella Wright',
      email: 'ellaw@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/18.svg',
        name: 'Liam Miller',
        level: 1,
      },
    ],
  },
  {
    id: '12',
    number: '#48623',
    status: 'open',
    priority: 'normal',
    title: 'Slow checkout process',
    date: 'November 2, 2023',
    customer: {
      avatar: '/img/avatars/20.svg',
      name: 'Mason Harris',
      email: 'masonh@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/4.svg',
        name: 'Aria Jackson',
        level: 1,
      },
      {
        avatar: '/img/avatars/9.svg',
        name: 'Oliver Smith',
        level: 2,
      },
    ],
  },
  {
    id: '13',
    number: '#48624',
    status: 'closed',
    priority: 'low',
    title: 'Incorrect billing address',
    date: 'November 5, 2023',
    customer: {
      avatar: '/img/avatars/11.svg',
      name: 'Aiden Turner',
      email: 'aident@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/22.svg',
        name: 'Ella Martinez',
        level: 1,
      },
    ],
  },
  {
    id: '14',
    number: '#48625',
    status: 'closed',
    priority: 'low',
    title: 'Missing order confirmation',
    date: 'November 8, 2023',
    customer: {
      avatar: '/img/avatars/15.svg',
      name: 'Zoe White',
      email: 'zoew@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/24.svg',
        name: 'Logan Clark',
        level: 1,
      },
    ],
  },
  {
    id: '15',
    number: '#48626',
    status: 'open',
    priority: 'high',
    title: 'Website not displaying correctly',
    date: 'November 10, 2023',
    customer: {
      avatar: '/img/avatars/16.svg',
      name: 'Harper Garcia',
      email: 'harperg@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/8.svg',
        name: 'Eli Davis',
        level: 1,
      },
    ],
  },
  {
    id: '16',
    number: '#48627',
    status: 'open',
    priority: 'normal',
    title: 'Payment processing error',
    date: 'November 13, 2023',
    customer: {
      avatar: '/img/avatars/5.svg',
      name: 'Lucas Thompson',
      email: 'lucast@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/6.svg',
        name: 'Mila Mitchell',
        level: 1,
      },
    ],
  },
  {
    id: '17',
    number: '#48628',
    status: 'closed',
    priority: 'low',
    title: 'Incorrect product specifications',
    date: 'November 16, 2023',
    customer: {
      avatar: '/img/avatars/19.svg',
      name: 'Noah Baker',
      email: 'noahb@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/21.svg',
        name: 'Sofia Adams',
        level: 1,
      },
      {
        avatar: '/img/avatars/12.svg',
        name: 'Henry Parker',
        level: 2,
      },
    ],
  },
  {
    id: '18',
    number: '#48629',
    status: 'closed',
    priority: 'low',
    title: 'Late product delivery',
    date: 'November 18, 2023',
    customer: {
      avatar: '/img/avatars/2.svg',
      name: 'Olivia Turner',
      email: 'oliviat@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/1.svg',
        name: 'William Wilson',
        level: 1,
      },
    ],
  },
  {
    id: '19',
    number: '#48630',
    status: 'open',
    priority: 'high',
    title: 'Website security concern',
    date: 'November 20, 2023',
    customer: {
      avatar: '/img/avatars/7.svg',
      name: 'Ella Martin',
      email: 'ellam@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/23.svg',
        name: 'Michael Turner',
        level: 1,
      },
      {
        avatar: '/img/avatars/10.svg',
        name: 'Sofia Mitchell',
        level: 2,
      },
    ],
  },
  {
    id: '20',
    number: '#48631',
    status: 'open',
    priority: 'normal',
    title: 'Product not received',
    date: 'November 22, 2023',
    customer: {
      avatar: '/img/avatars/25.svg',
      name: 'Logan Parker',
      email: 'loganp@example.com',
    },
    assignees: [
      {
        avatar: '/img/avatars/17.svg',
        name: 'Aria Harris',
        level: 1,
      },
    ],
  },
];
