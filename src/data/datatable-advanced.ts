import type { IconifyIcon } from '@iconify/react';

export const data: {
  picture: string | null;
  name: string;
  position: string;
  office: string;
  extn: string;
  startDate: string;
  salary: string;
  country: string;
  rating: 1 | 2 | 3 | 4 | 5;
  skills: {
    name: string;
    icon: string | IconifyIcon;
  }[];
}[] = [
  {
    picture: null,
    name: 'Tiger Nixon',
    position: 'System Architect',
    office: 'Edinburgh',
    extn: '5421',
    startDate: '2011/04/25',
    salary: '$320,800',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:kubernetes',
      },
      {
        name: 'Docker',
        icon: 'logos:docker-icon',
      },
      {
        name: 'Terraform',
        icon: 'logos:terraform-icon',
      },
    ],
  },
  {
    picture: '/img/avatars/18.svg',
    name: 'Garrett Winters',
    position: 'Accountant',
    office: 'Tokyo',
    extn: '8422',
    startDate: '2011/07/25',
    salary: '$170,750',
    country: 'jp',
    rating: 4,
    skills: [
      {
        name: 'Processwire',
        icon: 'logos:processwire-icon',
      },
      {
        name: 'Salesforce',
        icon: 'logos:salesforce',
      },
      {
        name: 'Obsidian',
        icon: 'logos:obsidian-icon',
      },
    ],
  },
  {
    picture: '/img/avatars/14.svg',
    name: 'Ashton Cox',
    position: 'Senior Technical Author',
    office: 'San Francisco',
    extn: '1562',
    startDate: '2009/01/12',
    salary: '$86,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Vue',
        icon: 'logos:vue',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Svelte',
        icon: 'logos:svelte-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Cedric Kelly',
    position: 'Senior Javascript Developer',
    office: 'Edinburgh',
    extn: '6224',
    startDate: '2012/03/29',
    salary: '$433,060',
    country: 'uk',
    rating: 3,
    skills: [
      {
        name: 'Javascript',
        icon: 'logos:javascript',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Vue',
        icon: 'logos:vue',
      },
    ],
  },
  {
    picture: '/img/avatars/15.svg',
    name: 'Airi Sato',
    position: 'Software Engineer',
    office: 'Tokyo',
    extn: '5407',
    startDate: '2008/11/28',
    salary: '$162,700',
    country: 'jp',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:angular-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:javascript',
      },
    ],
  },
  {
    picture: '/img/avatars/9.svg',
    name: 'Brielle Williamson',
    position: 'Integration Specialist',
    office: 'New York',
    extn: '4804',
    startDate: '2012/12/02',
    salary: '$372,000',
    country: 'us',
    rating: 4,
    skills: [
      {
        name: 'HTML5',
        icon: 'logos:html-5',
      },
      {
        name: 'Tailwind CSS',
        icon: 'logos:tailwindcss-icon',
      },
      {
        name: 'Angular',
        icon: 'logos:angular-icon',
      },
    ],
  },
  {
    picture: '/img/avatars/23.svg',
    name: 'Herrod Chandler',
    position: 'Sales Assistant',
    office: 'San Francisco',
    extn: '9608',
    startDate: '2012/08/06',
    salary: '$137,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Brave',
        icon: 'logos:brave',
      },
      {
        name: 'Buildkite',
        icon: 'logos:buildkite-icon',
      },
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Cirrus',
        icon: 'logos:cirrus',
      },
    ],
  },
  {
    picture: null,
    name: 'Rhona Davidson',
    position: 'Integration Specialist',
    office: 'Tokyo',
    extn: '6200',
    startDate: '2010/10/14',
    salary: '$327,900',
    country: 'jp',
    rating: 5,
    skills: [
      {
        name: 'Ionic',
        icon: 'logos:ionic-icon',
      },
      {
        name: 'Hashnode',
        icon: 'logos:hashnode-icon',
      },
      {
        name: 'Flutter',
        icon: 'logos:flutter',
      },
    ],
  },
  {
    picture: '/img/avatars/2.svg',
    name: 'Colleen Hurst',
    position: 'Javascript Developer',
    office: 'San Francisco',
    extn: '2360',
    startDate: '2009/09/15',
    salary: '$205,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Angular',
        icon: 'logos:angular-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Javascript',
        icon: 'logos:javascript',
      },
    ],
  },
  {
    picture: null,
    name: 'Sonya Frost',
    position: 'Software Engineer',
    office: 'Edinburgh',
    extn: '1667',
    startDate: '2008/12/13',
    salary: '$103,600',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Svelte',
        icon: 'logos:svelte-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Vue',
        icon: 'logos:vue',
      },
    ],
  },
  {
    picture: '/img/avatars/2.svg',
    name: 'Jena Gaines',
    position: 'Office Manager',
    office: 'London',
    extn: '3814',
    startDate: '2008/12/19',
    salary: '$90,560',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:kubernetes',
      },
      {
        name: 'Docker',
        icon: 'logos:docker-icon',
      },
      {
        name: 'Terraform',
        icon: 'logos:terraform-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Quinn Flynn',
    position: 'Support Lead',
    office: 'Edinburgh',
    extn: '9497',
    startDate: '2013/03/03',
    salary: '$342,000',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Brave',
        icon: 'logos:brave',
      },
      {
        name: 'Buildkite',
        icon: 'logos:buildkite-icon',
      },
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Cirrus',
        icon: 'logos:cirrus',
      },
    ],
  },
  {
    picture: null,
    name: 'Charde Marshall',
    position: 'Regional Director',
    office: 'San Francisco',
    extn: '6741',
    startDate: '2008/10/16',
    salary: '$470,600',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Meilisearch',
        icon: 'logos:meilisearch',
      },
      {
        name: 'Medusa',
        icon: 'logos:medusa-icon',
      },
      {
        name: 'Moon',
        icon: 'logos:moon',
      },
    ],
  },
  {
    picture: null,
    name: 'Haley Kennedy',
    position: 'Senior Marketing Designer',
    office: 'London',
    extn: '3597',
    startDate: '2012/12/18',
    salary: '$313,500',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Infer',
        icon: 'logos:infer',
      },
      {
        name: 'Google Ads',
        icon: 'logos:google-ads',
      },
      {
        name: 'Fogbugz',
        icon: 'logos:fogbugz-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Tatyana Fitzpatrick',
    position: 'Regional Director',
    office: 'London',
    extn: '1965',
    startDate: '2010/03/17',
    salary: '$385,750',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Infer',
        icon: 'logos:infer',
      },
      {
        name: 'Google Ads',
        icon: 'logos:google-ads',
      },
      {
        name: 'Fogbugz',
        icon: 'logos:fogbugz-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Michael Silva',
    position: 'Marketing Designer',
    office: 'London',
    extn: '1581',
    startDate: '2012/11/27',
    salary: '$198,500',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Infer',
        icon: 'logos:infer',
      },
      {
        name: 'Google Ads',
        icon: 'logos:google-ads',
      },
      {
        name: 'Fogbugz',
        icon: 'logos:fogbugz-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Paul Byrd',
    position: 'Chief Financial Officer (CFO)',
    office: 'New York',
    extn: '3059',
    startDate: '2010/06/09',
    salary: '$725,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:kubernetes',
      },
      {
        name: 'Docker',
        icon: 'logos:docker-icon',
      },
      {
        name: 'Terraform',
        icon: 'logos:terraform-icon',
      },
    ],
  },
  {
    picture: '/img/avatars/22.svg',
    name: 'Gloria Little',
    position: 'Systems Administrator',
    office: 'New York',
    extn: '1721',
    startDate: '2009/04/10',
    salary: '$237,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:kubernetes',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:element',
      },
    ],
  },
  {
    picture: '/img/avatars/20.svg',
    name: 'Bradley Greer',
    position: 'Software Engineer',
    office: 'London',
    extn: '2558',
    startDate: '2012/10/13',
    salary: '$132,000',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'C++',
        icon: 'logos:c-plusplus',
      },
      {
        name: 'Bootstrap',
        icon: 'logos:bootstrap',
      },
      {
        name: 'EsLint',
        icon: 'logos:eslint',
      },
    ],
  },
  {
    picture: '/img/avatars/19.svg',
    name: 'Dai Rios',
    position: 'Personnel Lead',
    office: 'Edinburgh',
    extn: '2290',
    startDate: '2012/09/26',
    salary: '$217,500',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Origin',
        icon: 'logos:origin',
      },
      {
        name: 'Panda CSS',
        icon: 'logos:pandacss-icon',
      },
      {
        name: 'Open Zeppelin',
        icon: 'logos:open-zeppelin-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Jenette Caldwell',
    position: 'Development Lead',
    office: 'New York',
    extn: '1937',
    startDate: '2011/09/03',
    salary: '$345,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Vue',
        icon: 'logos:vue',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Svelte',
        icon: 'logos:svelte-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Yuri Berry',
    position: 'Chief Marketing Officer (CMO)',
    office: 'New York',
    extn: '6154',
    startDate: '2009/06/25',
    salary: '$675,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Jamstack',
        icon: 'logos:jamstack-icon',
      },
      {
        name: 'Incident.io',
        icon: 'logos:incident-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:element',
      },
    ],
  },
  {
    picture: '/img/avatars/17.svg',
    name: 'Caesar Vance',
    position: 'Pre-Sales Support',
    office: 'New York',
    extn: '8330',
    startDate: '2011/12/12',
    salary: '$106,450',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Jamstack',
        icon: 'logos:jamstack-icon',
      },
      {
        name: 'Incident.io',
        icon: 'logos:incident-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:element',
      },
    ],
  },
  {
    picture: '/img/avatars/25.svg',
    name: 'Doris Wilder',
    position: 'Sales Assistant',
    office: 'Sydney',
    extn: '3023',
    startDate: '2010/09/20',
    salary: '$85,600',
    country: 'au',
    rating: 5,
    skills: [
      {
        name: 'Supabase',
        icon: 'logos:supabase-icon',
      },
      {
        name: 'Waypoint',
        icon: 'logos:waypoint-icon',
      },
      {
        name: 'Zoom',
        icon: 'logos:zoom-icon',
      },
    ],
  },
  {
    picture: '/img/avatars/26.svg',
    name: 'Angelica Ramos',
    position: 'Chief Executive Officer (CEO)',
    office: 'London',
    extn: '5797',
    startDate: '2009/10/09',
    salary: '$1,200,000',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Brave',
        icon: 'logos:brave',
      },
      {
        name: 'Buildkite',
        icon: 'logos:buildkite-icon',
      },
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Cirrus',
        icon: 'logos:cirrus',
      },
    ],
  },
  {
    picture: '/img/avatars/13.svg',
    name: 'Gavin Joyce',
    position: 'Developer',
    office: 'Edinburgh',
    extn: '8822',
    startDate: '2010/12/22',
    salary: '$92,575',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Supabase',
        icon: 'logos:supabase-icon',
      },
      {
        name: 'Waypoint',
        icon: 'logos:waypoint-icon',
      },
      {
        name: 'Zoom',
        icon: 'logos:zoom-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Jennifer Chang',
    position: 'Regional Director',
    office: 'Singapore',
    extn: '9239',
    startDate: '2010/11/14',
    salary: '$357,650',
    country: 'ch',
    rating: 4,
    skills: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
    ],
  },
  {
    picture: null,
    name: 'Brenden Wagner',
    position: 'Software Engineer',
    office: 'San Francisco',
    extn: '1314',
    startDate: '2011/06/07',
    salary: '$206,850',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Ionic',
        icon: 'logos:ionic-icon',
      },
      {
        name: 'Hashnode',
        icon: 'logos:hashnode-icon',
      },
      {
        name: 'Flutter',
        icon: 'logos:flutter',
      },
    ],
  },
  {
    picture: '/img/avatars/21.svg',
    name: 'Fiona Green',
    position: 'Chief Operating Officer (COO)',
    office: 'San Francisco',
    extn: '2947',
    startDate: '2010/03/11',
    salary: '$850,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Salesforce',
        icon: 'logos:salesforce',
      },
      {
        name: 'Rax',
        icon: 'logos:rax',
      },
      {
        name: 'Pushbullet',
        icon: 'logos:pushbullet',
      },
    ],
  },
  {
    picture: null,
    name: 'Shou Itou',
    position: 'Regional Marketing',
    office: 'Tokyo',
    extn: '8899',
    startDate: '2011/08/14',
    salary: '$163,000',
    country: 'jp',
    rating: 5,
    skills: [
      {
        name: 'Salesforce',
        icon: 'logos:salesforce',
      },
      {
        name: 'Rax',
        icon: 'logos:rax',
      },
      {
        name: 'Pushbullet',
        icon: 'logos:pushbullet',
      },
    ],
  },
  {
    picture: null,
    name: 'Michelle House',
    position: 'Integration Specialist',
    office: 'Sydney',
    extn: '2769',
    startDate: '2011/06/02',
    salary: '$95,400',
    country: 'au',
    rating: 5,
    skills: [
      {
        name: 'Ionic',
        icon: 'logos:ionic-icon',
      },
      {
        name: 'Hashnode',
        icon: 'logos:hashnode-icon',
      },
      {
        name: 'Flutter',
        icon: 'logos:flutter',
      },
    ],
  },
  {
    picture: null,
    name: 'Suki Burks',
    position: 'Developer',
    office: 'London',
    extn: '6832',
    startDate: '2009/10/22',
    salary: '$114,500',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
      {
        name: 'Bootstrap',
        icon: 'logos:bootstrap',
      },
      {
        name: 'EsLint',
        icon: 'logos:eslint',
      },
    ],
  },
  {
    picture: null,
    name: 'Prescott Bartlett',
    position: 'Technical Author',
    office: 'London',
    extn: '3606',
    startDate: '2011/05/07',
    salary: '$145,000',
    country: 'uk',
    rating: 3,
    skills: [
      {
        name: 'Asana',
        icon: 'logos:asana-icon',
      },
      {
        name: 'Jamstack',
        icon: 'logos:jamstack-icon',
      },
      {
        name: 'Incident.io',
        icon: 'logos:incident-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:element',
      },
    ],
  },
  {
    picture: '/img/avatars/11.svg',
    name: 'Gavin Cortez',
    position: 'Team Leader',
    office: 'San Francisco',
    extn: '2860',
    startDate: '2008/10/26',
    salary: '$235,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
      {
        name: 'Kinto',
        icon: 'logos:kinto-icon',
      },
      {
        name: 'Itsalive',
        icon: 'logos:itsalive-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Martena Mccray',
    position: 'Post-Sales support',
    office: 'Edinburgh',
    extn: '8240',
    startDate: '2011/03/09',
    salary: '$324,050',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
      {
        name: 'Kinto',
        icon: 'logos:kinto-icon',
      },
      {
        name: 'Itsalive',
        icon: 'logos:itsalive-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Unity Butler',
    position: 'Marketing Designer',
    office: 'San Francisco',
    extn: '5384',
    startDate: '2009/12/09',
    salary: '$85,675',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
      {
        name: 'Kinto',
        icon: 'logos:kinto-icon',
      },
      {
        name: 'Itsalive',
        icon: 'logos:itsalive-icon',
      },
    ],
  },
  {
    picture: '/img/avatars/8.svg',
    name: 'Howard Hatfield',
    position: 'Office Manager',
    office: 'San Francisco',
    extn: '7031',
    startDate: '2008/12/16',
    salary: '$164,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'C++',
        icon: 'logos:c-plusplus',
      },
      {
        name: 'Bootstrap',
        icon: 'logos:bootstrap',
      },
      {
        name: 'EsLint',
        icon: 'logos:eslint',
      },
    ],
  },
  {
    picture: '/img/avatars/24.svg',
    name: 'Hope Fuentes',
    position: 'Secretary',
    office: 'San Francisco',
    extn: '6318',
    startDate: '2010/02/12',
    salary: '$109,850',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
      {
        name: 'Kinto',
        icon: 'logos:kinto-icon',
      },
      {
        name: 'Itsalive',
        icon: 'logos:itsalive-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Vivian Harrell',
    position: 'Financial Controller',
    office: 'San Francisco',
    extn: '9422',
    startDate: '2009/02/14',
    salary: '$452,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Figma',
        icon: 'logos:figma',
      },
      {
        name: 'XD',
        icon: 'logos:adobe-xd',
      },
      {
        name: 'Illustrator',
        icon: 'logos:adobe-illustrator',
      },
    ],
  },
  {
    picture: null,
    name: 'Timothy Mooney',
    position: 'Office Manager',
    office: 'London',
    extn: '7580',
    startDate: '2008/12/11',
    salary: '$136,200',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Salesforce',
        icon: 'logos:salesforce',
      },
      {
        name: 'Rax',
        icon: 'logos:rax',
      },
      {
        name: 'Pushbullet',
        icon: 'logos:pushbullet',
      },
    ],
  },
  {
    picture: null,
    name: 'Jackson Bradshaw',
    position: 'Director',
    office: 'New York',
    extn: '1042',
    startDate: '2008/09/26',
    salary: '$645,750',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
    ],
  },
  {
    picture: null,
    name: 'Olivia Liang',
    position: 'Support Engineer',
    office: 'Singapore',
    extn: '2120',
    startDate: '2011/02/03',
    salary: '$234,500',
    country: 'ch',
    rating: 5,
    skills: [
      {
        name: 'Progress',
        icon: 'logos:progress',
      },
      {
        name: 'Ops Genie',
        icon: 'logos:opsgenie',
      },
      {
        name: 'Shopify',
        icon: 'logos:shopify',
      },
    ],
  },
  {
    picture: '/img/avatars/1.svg',
    name: 'Bruno Nash',
    position: 'Backend Developer',
    office: 'London',
    extn: '6222',
    startDate: '2011/05/03',
    salary: '$163,500',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
    ],
  },
  {
    picture: null,
    name: 'Sakura Yamamoto',
    position: 'Support Engineer',
    office: 'Tokyo',
    extn: '9383',
    startDate: '2009/08/19',
    salary: '$139,575',
    country: 'jp',
    rating: 5,
    skills: [
      {
        name: 'Salesforce',
        icon: 'logos:salesforce',
      },
      {
        name: 'Rax',
        icon: 'logos:rax',
      },
      {
        name: 'Pushbullet',
        icon: 'logos:pushbullet',
      },
    ],
  },
  {
    picture: null,
    name: 'Thor Walton',
    position: 'Developer',
    office: 'New York',
    extn: '8327',
    startDate: '2013/08/11',
    salary: '$98,540',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Zendesk',
        icon: 'logos:zendesk-icon',
      },
      {
        name: 'Terraform',
        icon: 'logos:terraform-icon',
      },
      {
        name: 'Storybook',
        icon: 'logos:storybook-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Finn Camacho',
    position: 'Support Engineer',
    office: 'San Francisco',
    extn: '2927',
    startDate: '2009/07/07',
    salary: '$87,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Zendesk',
        icon: 'logos:zendesk-icon',
      },
      {
        name: 'Terraform',
        icon: 'logos:terraform-icon',
      },
      {
        name: 'Storybook',
        icon: 'logos:storybook-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Serge Baldwin',
    position: 'Data Coordinator',
    office: 'Singapore',
    extn: '8352',
    startDate: '2012/04/09',
    salary: '$138,575',
    country: 'ch',
    rating: 5,
    skills: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
    ],
  },
  {
    picture: null,
    name: 'Zenaida Frank',
    position: 'Software Engineer',
    office: 'New York',
    extn: '7439',
    startDate: '2010/01/04',
    salary: '$125,250',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
    ],
  },
  {
    picture: null,
    name: 'Zorita Serrano',
    position: 'Software Engineer',
    office: 'San Francisco',
    extn: '4389',
    startDate: '2012/06/01',
    salary: '$115,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:kubernetes',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:element',
      },
    ],
  },
  {
    picture: '/img/avatars/10.svg',
    name: 'Jennifer Acosta',
    position: 'Junior Javascript Developer',
    office: 'Edinburgh',
    extn: '3431',
    startDate: '2013/02/01',
    salary: '$75,650',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:angular-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:javascript',
      },
    ],
  },
  {
    picture: '/img/avatars/5.svg',
    name: 'Cara Stevens',
    position: 'UI/UX Designer',
    office: 'New York',
    extn: '3990',
    startDate: '2011/12/06',
    salary: '$145,600',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Figma',
        icon: 'logos:figma',
      },
      {
        name: 'XD',
        icon: 'logos:adobe-xd',
      },
      {
        name: 'Illustrator',
        icon: 'logos:adobe-illustrator',
      },
    ],
  },
  {
    picture: '/img/avatars/12.svg',
    name: 'Hermione Butler',
    position: 'Regional Director',
    office: 'London',
    extn: '1016',
    startDate: '2011/03/21',
    salary: '$356,250',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Python',
        icon: 'logos:python',
      },
      {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
      },
      {
        name: 'C#',
        icon: 'logos:c-sharp',
      },
    ],
  },
  {
    picture: null,
    name: 'Lael Greer',
    position: 'Systems Administrator',
    office: 'London',
    extn: '6733',
    startDate: '2009/02/27',
    salary: '$103,500',
    country: 'uk',
    rating: 5,
    skills: [
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
      {
        name: 'Kinto',
        icon: 'logos:kinto-icon',
      },
      {
        name: 'Itsalive',
        icon: 'logos:itsalive-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Jonas Alexander',
    position: 'Developer',
    office: 'San Francisco',
    extn: '8196',
    startDate: '2010/07/14',
    salary: '$86,500',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'C++',
        icon: 'logos:c-plusplus',
      },
      {
        name: 'Bootstrap',
        icon: 'logos:bootstrap',
      },
      {
        name: 'EsLint',
        icon: 'logos:eslint',
      },
    ],
  },
  {
    picture: null,
    name: 'Shad Decker',
    position: 'Regional Director',
    office: 'Edinburgh',
    extn: '6373',
    startDate: '2008/11/13',
    salary: '$183,000',
    country: 'uk',
    rating: 4,
    skills: [
      {
        name: 'Mailjet',
        icon: 'logos:mailjet-icon',
      },
      {
        name: 'Kinto',
        icon: 'logos:kinto-icon',
      },
      {
        name: 'Itsalive',
        icon: 'logos:itsalive-icon',
      },
    ],
  },
  {
    picture: null,
    name: 'Michael Bruce',
    position: 'Javascript Developer',
    office: 'Singapore',
    extn: '5384',
    startDate: '2011/06/27',
    salary: '$183,000',
    country: 'ch',
    rating: 5,
    skills: [
      {
        name: 'Kubernetes',
        icon: 'logos:angular-icon',
      },
      {
        name: 'React',
        icon: 'logos:react',
      },
      {
        name: 'Element',
        icon: 'logos:javascript',
      },
    ],
  },
  {
    picture: '/img/avatars/4.svg',
    name: 'Donna Snider',
    position: 'Customer Support',
    office: 'New York',
    extn: '4226',
    startDate: '2011/01/25',
    salary: '$112,000',
    country: 'us',
    rating: 5,
    skills: [
      {
        name: 'Progress',
        icon: 'logos:progress',
      },
      {
        name: 'Ops Genie',
        icon: 'logos:opsgenie',
      },
      {
        name: 'Shopify',
        icon: 'logos:shopify',
      },
    ],
  },
];
