export const boards: {
  title: string;
  icon: string;
  summary: string;
  assignees: string[];
  deals: {
    lost: string;
    won: string;
  };
}[] = [
  {
    title: 'Industry',
    icon: '/img/logo/companies/tesla.svg',
    summary: '45 deals, in 6 companies',
    assignees: [
      '/img/avatars/10.svg',
      '/img/avatars/24.svg',
      '/img/avatars/6.svg',
      '/img/avatars/21.svg',
      '/img/avatars/7.svg',
    ],
    deals: {
      lost: '1.2k',
      won: '3.4k',
    },
  },
  {
    title: 'Commerce',
    icon: '/img/logo/companies/amazon.svg',
    summary: '78 deals, in 17 companies',
    assignees: [
      '/img/avatars/12.svg',
      '/img/avatars/3.svg',
      '/img/avatars/2.svg',
      '/img/avatars/4.svg',
      '/img/avatars/5.svg',
      '/img/avatars/6.svg',
      '/img/avatars/7.svg',
      '/img/avatars/12.svg',
      '/img/avatars/18.svg',
    ],
    deals: {
      lost: '2.7k',
      won: '9.4k',
    },
  },
  {
    title: 'Technology',
    icon: '/img/logo/companies/atlassian.svg',
    summary: '117 deals, in 43 companies',
    assignees: [
      '/img/avatars/14.svg',
      '/img/avatars/15.svg',
      '/img/avatars/9.svg',
      '/img/avatars/10.svg',
      '/img/avatars/4.svg',
      '/img/avatars/8.svg',
      '/img/avatars/2.svg',
      '/img/avatars/18.svg',
      '/img/avatars/19.svg',
    ],
    deals: {
      lost: '5.7k',
      won: '23.9k',
    },
  },
  {
    title: 'Clothing',
    icon: '/img/logo/companies/hm.svg',
    summary: '62 deals, in 12 companies',
    assignees: [
      '/img/avatars/18.svg',
      '/img/avatars/17.svg',
      '/img/avatars/6.svg',
      '/img/avatars/18.svg',
      '/img/avatars/17.svg',
      '/img/avatars/6.svg',
      '/img/avatars/18.svg',
      '/img/avatars/17.svg',
      '/img/avatars/6.svg',
    ],
    deals: {
      lost: '1k',
      won: '5.2k',
    },
  },
  {
    title: 'Trips & Travel',
    icon: '/img/logo/companies/airbnb.svg',
    summary: '12 deals, in 3 companies',
    assignees: [
      '/img/avatars/11.svg',
      '/img/avatars/8.svg',
      '/img/avatars/25.svg',
      '/img/avatars/11.svg',
      '/img/avatars/44.svg',
      '/img/avatars/25.svg',
      '/img/avatars/11.svg',
      '/img/avatars/44.svg',
      '/img/avatars/25.svg',
    ],
    deals: {
      lost: '800',
      won: '2.6k',
    },
  },
];
