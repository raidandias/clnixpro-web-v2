export const contacts: {
  name: string;
  job: string;
  email: string;
  img: string;
  status: 'Working' | 'Available' | 'Off';
  earnings: number;
  reviewedBy: {
    name: string;
    image: string;
  };
}[] = [
  {
    name: 'Helen Miller',
    job: 'Software Engineer',
    email: 'helenmiller@gmail.com',
    img: '/img/avatars/12.svg',
    status: 'Working',
    reviewedBy: { name: 'Christina C.', image: '/img/avatars/24.svg' },
    earnings: 879.29,
  },
  {
    name: 'Mark Wallace',
    job: 'UX Designer',
    email: 'mwallace@gmail.com',
    img: '/img/avatars/13.svg',
    status: 'Available',
    reviewedBy: { name: 'Lana D.', image: '/img/avatars/4.svg' },
    earnings: 1575.65,
  },
  {
    name: 'Kattie Jensen',
    job: 'Product Manager',
    email: 'kattiejen@gmail.com',
    img: '/img/avatars/21.svg',
    status: 'Off',
    reviewedBy: { name: 'Lana D.', image: '/img/avatars/4.svg' },
    earnings: 2846.15,
  },
  {
    name: 'Daniel Craig',
    job: 'Backend Developer',
    email: 'danielcraig@gmail.com',
    img: '/img/avatars/11.svg',
    status: 'Available',
    reviewedBy: { name: 'Henry W.', image: '/img/avatars/1.svg' },
    earnings: 3845.12,
  },
  {
    name: 'Kendra Wilson',
    job: 'Mobile Developer',
    email: 'kendraw@gmail.com',
    img: '/img/avatars/10.svg',
    status: 'Available',
    reviewedBy: { name: 'Jude S.', image: '/img/avatars/14.svg' },
    earnings: 6235.47,
  },
  {
    name: 'Roberto Rodriguez',
    job: 'Solution Architect',
    email: 'rrodriguez@gmail.com',
    img: '/img/avatars/21.svg',
    status: 'Available',
    reviewedBy: { name: 'July M.', image: '/img/avatars/9.svg' },
    earnings: 3211.29,
  },
  {
    name: 'Christina Chu',
    job: 'Frontend Developer',
    email: 'cchu@gmail.com',
    img: '/img/avatars/24.svg',
    status: 'Available',
    reviewedBy: { name: 'Maynard T.', image: '/img/avatars/6.svg' },
    earnings: 1687.32,
  },
  {
    name: 'Selena Rayver',
    job: 'Web Developer',
    email: 'srayver@gmail.com',
    img: '/img/avatars/2.svg',
    status: 'Available',
    reviewedBy: { name: 'Anthony M.', image: '/img/avatars/7.svg' },
    earnings: 2256.98,
  },
  {
    name: 'Albert Wesker',
    job: 'Project Manager',
    email: 'weskera@gmail.com',
    img: '/img/avatars/23.svg',
    status: 'Available',
    reviewedBy: { name: 'Lana D.', image: '/img/avatars/4.svg' },
    earnings: 5812.28,
  },
  {
    name: 'Omar Wilson',
    job: 'Web Designer',
    email: 'omarw@gmail.com',
    img: '/img/avatars/16.svg',
    status: 'Available',
    reviewedBy: { name: 'Maynard T.', image: '/img/avatars/6.svg' },
    earnings: 842.17,
  },
  {
    name: 'Natalya Simonova',
    job: 'UI/UX Designer',
    email: 'natsimonov@gmail.com',
    img: '/img/avatars/26.svg',
    status: 'Available',
    reviewedBy: { name: 'Jude S.', image: '/img/avatars/14.svg' },
    earnings: 1879.59,
  },
  {
    name: 'Samantha Gheller',
    job: 'Sales Manager',
    email: 'samgheller@gmail.com',
    img: '/img/avatars/22.svg',
    status: 'Available',
    reviewedBy: { name: 'July M.', image: '/img/avatars/9.svg' },
    earnings: 5981.12,
  },
  {
    name: 'Clark SMith',
    job: 'HR Manager',
    email: 'clarksm@gmail.com',
    img: '/img/avatars/3.svg',
    status: 'Available',
    reviewedBy: { name: 'Anthony M.', image: '/img/avatars/7.svg' },
    earnings: 3671.48,
  },
  {
    name: 'Sam Gordon',
    job: 'Team Manager',
    email: 'samgordon@gmail.com',
    img: '/img/avatars/20.svg',
    status: 'Available',
    reviewedBy: { name: 'Lana D.', image: '/img/avatars/4.svg' },
    earnings: 4598.26,
  },
];
