export const products: {
  name: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}[] = [
  {
    name: 'Drone',
    sku: 'SKU-P2334',
    quantity: 1,
    unitPrice: 35.0,
    totalPrice: 35.0,
  },
  {
    name: 'Graphical pen',
    sku: 'SKU-P456',
    quantity: 1,
    unitPrice: 80.0,
    totalPrice: 80.0,
  },
  {
    name: 'Optical mouse',
    sku: 'SKU-P89265',
    quantity: 1,
    unitPrice: 72.0,
    totalPrice: 72.0,
  },
  {
    name: 'Nomad keyboard',
    sku: 'SKU-P2648',
    quantity: 1,
    unitPrice: 80.0,
    totalPrice: 80.0,
  },
];

export const invoices: {
  id: string;
  created: string;
  amount: number;
  status: 'Paid' | 'Pending';
  user: string;
  lastUpdated: string;
}[] = [
  {
    id: '#INV-45687',
    created: '25 days ago',
    amount: 153.49,
    status: 'Pending',
    user: '/img/avatars/10.svg',
    lastUpdated: '3 days ago',
  },
  {
    id: '#INV-45698',
    created: '30 days ago',
    amount: 275.0,
    status: 'Paid',
    user: '/img/avatars/24.svg',
    lastUpdated: '6 days ago',
  },
  {
    id: '#INV-45592',
    created: '1 month ago',
    amount: 912.49,
    status: 'Paid',
    user: '/img/avatars/19.svg',
    lastUpdated: '12 days ago',
  },
  {
    id: '#INV-45571',
    created: '1 month ago',
    amount: 631.18,
    status: 'Paid',
    user: '/img/avatars/1.svg',
    lastUpdated: '2 weeks ago',
  },
  {
    id: '#INV-45279',
    created: '1 month ago',
    amount: 112.79,
    status: 'Paid',
    user: '/img/avatars/17.svg',
    lastUpdated: '2 weeks ago',
  },
  {
    id: '#INV-45569',
    created: '1 month ago',
    amount: 874.23,
    status: 'Paid',
    user: '/img/avatars/16.svg',
    lastUpdated: '2 weeks ago',
  },
  {
    id: '#INV-45562',
    created: '1 month ago',
    amount: 1254.19,
    status: 'Paid',
    user: '/img/avatars/11.svg',
    lastUpdated: '2 weeks ago',
  },
  {
    id: '#INV-45554',
    created: '1 month ago',
    amount: 165.49,
    status: 'Paid',
    user: '/img/avatars/4.svg',
    lastUpdated: '2 weeks ago',
  },
  {
    id: '#INV-45551',
    created: '1 month ago',
    amount: 598.29,
    status: 'Paid',
    user: '/img/avatars/8.svg',
    lastUpdated: '2 weeks ago',
  },
  {
    id: '#INV-45536',
    created: '2 months ago',
    amount: 789.32,
    status: 'Paid',
    user: '/img/avatars/12.svg',
    lastUpdated: '1 month ago',
  },
  {
    id: '#INV-45525',
    created: '2 months ago',
    amount: 114.98,
    status: 'Paid',
    user: '/img/avatars/2.svg',
    lastUpdated: '1 month ago',
  },
  {
    id: '#INV-45521',
    created: '2 months ago',
    amount: 298.42,
    status: 'Paid',
    user: '/img/avatars/11.svg',
    lastUpdated: '1 month ago',
  },
];
