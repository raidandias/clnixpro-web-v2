import type { InboxMessage } from '@/types';

export const inbox: InboxMessage[] = [
  {
    avatar: '/img/avatars/24.svg',
    sender: 'Anna',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    received_at: '30 minutes ago',
    read: false,
  },
  {
    avatar: '/img/avatars/13.svg',
    sender: 'Marshall',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    received_at: '1 hour ago',
    read: false,
  },
  {
    avatar: '/img/avatars/10.svg',
    sender: 'Kendra',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    received_at: 'yesterday',
    read: true,
  },
];
