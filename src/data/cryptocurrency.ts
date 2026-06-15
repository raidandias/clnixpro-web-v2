interface Currency {
  id: string;
  icon: string;
  name: string;
  abreviation: string;
  price: number;
  amount: number;
  balance: number;
  progress: number;
  growth: number;
}

interface Activity {
  id: string;
  icon: string;
  name: string;
  description: string;
  currency: string;
  amount: number;
  date: string;
}

export const portfolioCurrencies: Currency[] = [
  {
    id: '1',
    icon: 'cryptocurrency-color:btc',
    name: 'Bitcoin',
    abreviation: 'BTC',
    price: 3398.53,
    amount: 112.3831981,
    balance: 381937.67,
    progress: 75,
    growth: 0.54,
  },
  {
    id: '2',
    icon: 'cryptocurrency-color:avax',
    name: 'Avax',
    abreviation: 'AVAX',
    price: 9.18,
    amount: 692,
    balance: 6352.56,
    progress: 12,
    growth: 1.27,
  },
  {
    id: '3',
    icon: 'cryptocurrency-color:dash',
    name: 'Dash',
    abreviation: 'DSH',
    price: 25.24,
    amount: 250,
    balance: 6310,
    progress: 36,
    growth: 0.54,
  },
  {
    id: '4',
    icon: 'cryptocurrency-color:eth',
    name: 'Ethereum',
    abreviation: 'ETH',
    price: 1543.55,
    amount: 328.72,
    balance: 507395.75,
    progress: 61,
    growth: 0.54,
  },
  {
    id: '5',
    icon: 'cryptocurrency-color:ltc',
    name: 'Litecoin',
    abreviation: 'LTC',
    price: 61.37,
    amount: 68,
    balance: 4173.16,
    progress: 22,
    growth: 0.54,
  },
];

export const walletActivities: Activity[] = [
  {
    id: '1',
    icon: 'lucide:arrow-up',
    name: 'Sent Bitcoin',
    description: 'Sent to another wallet',
    currency: 'BTC',
    amount: 0.58,
    date: 'Oct 12, 2023',
  },
  {
    id: '2',
    icon: 'logos:paypal',
    name: 'Withdraw funds',
    description: 'To Paypal account',
    currency: 'BTC',
    amount: 0.692,
    date: 'Oct 10, 2023',
  },
  {
    id: '3',
    icon: 'lucide:arrow-up',
    name: 'Sent Ethereum',
    description: 'To Ethereum address',
    currency: 'ETH',
    amount: 0.542,
    date: 'Oct 9, 2023',
  },
  {
    id: '4',
    icon: 'lucide:arrow-up',
    name: 'Sent Bitcoin',
    description: 'Sent to another wallet',
    currency: 'BTC',
    amount: 0.26,
    date: 'Oct 7, 2023',
  },
  {
    id: '5',
    icon: 'lucide:banknote',
    name: 'Withdraw funds',
    description: 'To bank account',
    currency: 'BTC',
    amount: 0.42183,
    date: 'Oct 4, 2023',
  },
];

export const currenciesMarket: Currency[] = [
  {
    id: '1',
    icon: 'cryptocurrency-color:btc',
    name: 'Bitcoin',
    abreviation: 'BTC',
    price: 3398.53,
    amount: 112.3831981,
    balance: 381937.67,
    progress: 75,
    growth: 0.54,
  },
  {
    id: '2',
    icon: 'cryptocurrency-color:req',
    name: 'Request Network',
    abreviation: 'REQ',
    price: 0.0623,
    amount: 884,
    balance: 55.0732,
    progress: 19,
    growth: -2.34,
  },
  {
    id: '3',
    icon: 'cryptocurrency-color:dash',
    name: 'Dash',
    abreviation: 'DSH',
    price: 25.24,
    amount: 250,
    balance: 6310,
    progress: 75,
    growth: 2.87,
  },
  {
    id: '4',
    icon: 'cryptocurrency-color:eth',
    name: 'Ethereum',
    abreviation: 'ETH',
    price: 1543.55,
    amount: 328.72,
    balance: 507395.75,
    progress: 75,
    growth: -0.24,
  },
  {
    id: '5',
    icon: 'cryptocurrency-color:ltc',
    name: 'Litecoin',
    abreviation: 'LTC',
    price: 61.37,
    amount: 68,
    balance: 4173.16,
    progress: 75,
    growth: 0.73,
  },
  {
    id: '6',
    icon: 'cryptocurrency-color:ht',
    name: 'Huobi token',
    abreviation: 'HT',
    price: 2.264348,
    amount: 500,
    balance: 1132.17,
    progress: 75,
    growth: -1.32,
  },
  {
    id: '7',
    icon: 'cryptocurrency-color:avax',
    name: 'Avax',
    abreviation: 'AVAX',
    price: 9.18,
    amount: 692,
    balance: 6352.56,
    progress: 54,
    growth: 1.27,
  },
];
