interface Transaction {
  id: string;
  customer: { name: string; avatar: string };
  progress: {
    percentage: number;
    statusText: 'In progress' | 'Complete' | 'Has issues' | 'Cancelled';
  };
  date: string;
  amount: number;
  paymentMethod:
    | 'Credit card'
    | 'PayPal'
    | 'Stripe'
    | 'Apple Pay'
    | 'Google Pay'
    | 'Bank account';
}

export const transactions: Transaction[] = [
  {
    id: 'T-4521',
    customer: {
      name: 'Okano',
      avatar: '/img/icons/logos/okano.svg',
    },
    progress: { percentage: 0, statusText: 'Complete' },
    date: 'Oct 19, 2023',
    amount: 2823.12,
    paymentMethod: 'Credit card',
  },
  {
    id: 'T-4520',
    customer: {
      name: 'Nitro Inc.',
      avatar: '/img/icons/logos/nitro.svg',
    },
    progress: { percentage: 0, statusText: 'Complete' },
    date: 'Oct 18, 2023',
    amount: 1276.11,
    paymentMethod: 'Stripe',
  },
  {
    id: 'T-4519',
    customer: {
      name: 'Flashlite',
      avatar: '/img/icons/logos/flashlite.svg',
    },
    progress: { percentage: 0, statusText: 'Complete' },
    date: 'Oct 17, 2023',
    amount: 3891.45,
    paymentMethod: 'Bank account',
  },
  {
    id: 'T-4518',
    customer: {
      name: 'Spiral Inc.',
      avatar: '/img/icons/logos/spiral.svg',
    },
    progress: { percentage: 0, statusText: 'Complete' },
    date: 'Oct 17, 2023',
    amount: 987.12,
    paymentMethod: 'Bank account',
  },
  {
    id: 'T-4517',
    customer: {
      name: 'Nitro Inc.',
      avatar: '/img/icons/logos/nitro.svg',
    },
    progress: { percentage: 0, statusText: 'Complete' },
    date: 'Oct 12, 2023',
    amount: 871.99,
    paymentMethod: 'Stripe',
  },
  {
    id: 'T-4516',
    customer: {
      name: 'Clover Inc.',
      avatar: '/img/icons/logos/clover.svg',
    },
    progress: { percentage: 0, statusText: 'Complete' },
    date: 'Oct 12, 2023',
    amount: 1762.0,
    paymentMethod: 'PayPal',
  },
];
