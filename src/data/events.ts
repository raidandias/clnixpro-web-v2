import type { SubEvent } from '@/types';

export const events: (SubEvent & {
  color: 'danger' | 'info' | 'success' | 'warning';
})[] = [
  {
    color: 'danger',
    date: {
      day: '12',
      dayOfWeek: 'thursday',
      month: 'october',
      year: 2023,
    },
    title: 'Startup Meetup',
    time: '06:30PM',
    participants: [
      '/img/avatars/12.svg',
      '/img/avatars/4.svg',
      '/img/avatars/10.svg',
      '/img/avatars/24.svg',
      '/img/avatars/2.svg',
      '/img/avatars/5.svg',
      '/img/avatars/18.svg',
      '/img/avatars/19.svg',
      '/img/avatars/20.svg',
    ],
    summary: `Lorem ipsum dolor sit amet, ad blandit intellegam cum, nulla
    legere possit id vim, clita nullam graecis duo ne.`,
  },
  {
    color: 'info',
    date: {
      day: '18',
      dayOfWeek: 'monday',
      month: 'november',
      year: 2023,
    },
    title: 'Vuejs Conference',
    time: '09:30AM',
    participants: [
      '/img/avatars/11.svg',
      '/img/avatars/13.svg',
      '/img/avatars/17.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
    ],
    summary: `Lorem ipsum dolor sit amet, ad blandit intellegam cum, nulla
    legere possit id vim, clita nullam graecis duo ne.`,
  },
  {
    color: 'success',
    date: {
      day: '03',
      dayOfWeek: 'tuesday',
      month: 'november',
      year: 2023,
    },
    title: 'Board Meeting',
    time: '10:30AM',
    participants: [
      '/img/avatars/16.svg',
      '/img/avatars/8.svg',
      '/img/avatars/22.svg',
      '/img/avatars/12.svg',
    ],
    summary: `Lorem ipsum dolor sit amet, ad blandit intellegam cum, nulla
    legere possit id vim, clita nullam graecis duo ne.`,
  },
  {
    color: 'warning',
    date: {
      day: '01',
      dayOfWeek: 'monday',
      month: 'october',
      year: 2023,
    },
    title: 'Project Review',
    time: '08:30AM',
    participants: [
      '/img/avatars/3.svg',
      '/img/avatars/24.svg',
      '/img/avatars/25.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
      '/img/avatars/20.svg',
    ],
    summary: `Lorem ipsum dolor sit amet, ad blandit intellegam cum, nulla
    legere possit id vim, clita nullam graecis duo ne.`,
  },
];
