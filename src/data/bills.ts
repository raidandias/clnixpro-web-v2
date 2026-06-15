export const bills: {
  id: string;
  updated: string;
  amount: number;
  status: 'Approved' | 'Pending' | 'Paid';
  logo: string;
  company: string;
  avatars: string[];
}[] = [
  {
    id: '#B-15654',
    updated: '2d ago',
    amount: 1228.21,
    status: 'Approved',
    logo: '/img/logo/companies/airbnb.svg',
    company: 'Airbnb',
    avatars: [
      '/img/avatars/3.svg',
      '/img/avatars/9.svg',
      '/img/avatars/6.svg',
      '/img/avatars/22.svg',
    ],
  },
  {
    id: '#B-16551',
    updated: '5d ago',
    amount: 768.49,
    status: 'Pending',
    logo: '/img/logo/companies/atlassian.svg',
    company: 'Atlassian',

    avatars: [
      '/img/avatars/10.svg',
      '/img/avatars/11.svg',
      '/img/avatars/24.svg',
    ],
  },
  {
    id: '#B-15321',
    updated: '5d ago',
    amount: 112.31,
    status: 'Paid',
    logo: '/img/logo/companies/google.svg',
    company: 'Google',

    avatars: [
      '/img/avatars/25.svg',
      '/img/avatars/13.svg',
      '/img/avatars/17.svg',
    ],
  },
  {
    id: '#B-15371',
    updated: 'a week ago',
    amount: 912.49,
    status: 'Paid',
    logo: '/img/logo/companies/hubspot.svg',
    company: 'Hubspot',

    avatars: [
      '/img/avatars/15.svg',
      '/img/avatars/7.svg',
      '/img/avatars/20.svg',
    ],
  },
  {
    id: '#B-15119',
    updated: 'a week ago',
    amount: 272.25,
    status: 'Paid',
    logo: '/img/logo/companies/slack.svg',
    company: 'Slack',

    avatars: ['/img/avatars/16.svg', '/img/avatars/10.svg'],
  },
  {
    id: '#B-15265',
    updated: 'a week ago',
    amount: 643.19,
    status: 'Paid',
    logo: '/img/logo/companies/amazon.svg',
    company: 'Amazon',

    avatars: ['/img/avatars/1.svg', '/img/avatars/2.svg', '/img/avatars/3.svg'],
  },
  {
    id: '#B-15261',
    updated: '2 weeks ago',
    amount: 4892.53,
    status: 'Paid',
    logo: '/img/logo/companies/tesla.svg',
    company: 'Tesla',

    avatars: ['/img/avatars/25.svg', '/img/avatars/22.svg'],
  },
  {
    id: '#B-15224',
    updated: '2 weeks ago',
    amount: 125.49,
    status: 'Paid',
    logo: '/img/logo/companies/gitlab.svg',
    company: 'Gitlab',

    avatars: ['/img/avatars/23.svg'],
  },
  {
    id: '#B-15161',
    updated: '2 weeks ago',
    amount: 459.99,
    status: 'Paid',
    logo: '/img/logo/companies/figma.svg',
    company: 'Figma',

    avatars: [
      '/img/avatars/2.svg',
      '/img/avatars/24.svg',
      '/img/avatars/10.svg',
    ],
  },
  {
    id: '#B-15159',
    updated: 'a month ago',
    amount: 59.99,
    status: 'Paid',
    logo: '/img/logo/companies/dribbble.svg',
    company: 'Dribbble',

    avatars: ['/img/avatars/11.svg', '/img/avatars/18.svg'],
  },
  {
    id: '#B-15144',
    updated: 'a month ago',
    amount: 129.99,
    status: 'Paid',
    logo: '/img/logo/companies/facebook.svg',
    company: 'Facebook',

    avatars: ['/img/avatars/16.svg', '/img/avatars/19.svg'],
  },
  {
    id: '#B-15129',
    updated: 'a month ago',
    amount: 924.31,
    status: 'Paid',
    logo: '/img/logo/companies/hm.svg',
    company: 'H&M',

    avatars: ['/img/avatars/3.svg', '/img/avatars/14.svg'],
  },
];
