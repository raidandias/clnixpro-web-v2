import type { Topic } from '@/types';

export const pinnedTopics: Topic[] = [
  {
    title: 'Important note about future partnerships',
    date: '2 hours ago',
    owner: {
      name: 'Tom Wilson',
      avatar: '/img/avatars/11.svg',
    },
    replies: 9,
    lastReply: {
      image: '/img/avatars/23.svg',
      date: '2 minutes ago',
    },
    isPinned: true,
  },
  {
    title: "Don't post team updates here anymore",
    date: '2 hours ago',
    owner: {
      name: 'Linda Gheller',
      avatar: '/img/avatars/26.svg',
    },
    replies: 9,
    lastReply: {
      image: '/img/avatars/10.svg',
      date: '2 hours ago',
    },
    isPinned: true,
  },
  {
    title: 'Congratz to John Markstrom!',
    date: '8 hours ago',
    owner: {
      name: 'Max Willburg',
      avatar: '/img/avatars/13.svg',
    },
    replies: 37,
    lastReply: {
      image: '/img/avatars/2.svg',
      date: '1 hour ago',
    },
    isPinned: true,
  },
];
export const unreadTopics: Topic[] = [
  {
    title: 'New Partnership with Plinko Systems',
    date: 'Oct 23',
    owner: {
      name: 'Anna Lopez',
      avatar: '/img/avatars/24.svg',
    },
    replies: 5,
    lastReply: {
      image: '/img/avatars/12.svg',
      date: '7 hours ago',
    },
  },
  {
    title: 'Technology bill to be approved by the Congress',
    date: 'Oct 23',
    owner: {
      name: 'Howard Stern',
      avatar: '/img/avatars/20.svg',
    },
    replies: 11,
    lastReply: {
      image: '/img/avatars/15.svg',
      date: '2 hours ago',
    },
  },
];
export const newTopics: Topic[] = [
  {
    title: 'Additional payment methods available',
    date: 'Today',
    owner: {
      name: 'Eddie Williams',
      avatar: '/img/avatars/15.svg',
    },
    replies: 3,
    lastReply: {
      image: '/img/avatars/14.svg',
      date: '30 minutes ago',
    },
  },
  {
    title: 'Payment now supports cryptocurrencies',
    date: 'Today',
    owner: {
      name: 'Kendra Wilson',
      avatar: '/img/avatars/10.svg',
    },
    replies: 17,
    lastReply: {
      image: '/img/avatars/1.svg',
      date: '12 minutes ago',
    },
  },
  {
    title: 'Internal Policies update',
    date: 'Today',
    owner: {
      name: 'Robert Blist',
      avatar: '/img/avatars/6.svg',
    },
    replies: 2,
    lastReply: {
      image: '/img/avatars/21.svg',
      date: '1 hour ago',
    },
  },
];
export const viewedTopics: Topic[] = [
  {
    title: 'Read these important GPDR updates',
    date: 'Oct 15',
    owner: {
      name: 'Alex Walsh',
      avatar: '/img/avatars/1.svg',
    },
    replies: 18,
    lastReply: {
      image: '/img/avatars/8.svg',
      date: '6 days ago',
    },
  },
  {
    title: 'Next Town Hall meeting will be on January',
    date: 'Oct 12',
    owner: {
      name: 'Clark Smith',
      avatar: '/img/avatars/3.svg',
    },
    replies: 6,
    lastReply: {
      image: '/img/avatars/11.svg',
      date: '5 days ago',
    },
  },
  {
    title: 'Company will entirely switch to Vuejs',
    date: 'Oct 9',
    owner: {
      name: 'Anna Lopez',
      avatar: '/img/avatars/24.svg',
    },
    replies: 58,
    lastReply: {
      image: '/img/avatars/17.svg',
      date: '8 days ago',
    },
    isLocked: true,
  },
  {
    title: 'Say Hello to dan Baxter, our new CFO',
    date: 'Oct 9',
    owner: {
      name: 'John Baxter',
      avatar: '/img/avatars/8.svg',
    },
    replies: 129,
    lastReply: {
      image: '/img/avatars/9.svg',
      date: '3 days ago',
    },
  },
  {
    title: 'Please fill your individual interview form',
    date: 'Oct 8',
    owner: {
      name: 'Clarissa Miller',
      avatar: '/img/avatars/5.svg',
    },
    replies: 15,
    lastReply: {
      image: '/img/avatars/10.svg',
      date: '1 days ago',
    },
  },
];
