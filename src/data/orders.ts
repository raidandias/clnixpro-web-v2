interface Order {
  id: string;
  amount: number;
  customer: { name: string; avatar: string };
  progress: {
    percentage: number;
    statusText:
      | 'In progress'
      | 'Needs info'
      | 'Has issues'
      | 'Cancelled'
      | 'Complete';
  };
  date: string;
  products: {
    name: string;
    image: string;
    sku: string;
  }[];
}

export const recentOrders: Order[] = [
  {
    id: 'O-S4561',
    amount: 721.12,
    customer: {
      name: 'Melany Fritz',
      avatar: '/img/avatars/25.svg',
    },
    progress: { percentage: 42, statusText: 'In progress' },
    date: 'Mar 14, 2023',
    products: [
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'AV Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
      {
        name: 'Skin Helper',
        image: '/img/illustrations/products/shoe-6.svg',
        sku: 'Vectra II Shoes',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/shoe-5.svg',
        sku: 'Wike Air Max',
      },
    ],
  },
  {
    id: 'S-05498',
    amount: 344.49,
    customer: {
      name: 'Howard Stern',
      avatar: '/img/avatars/20.svg',
    },
    progress: { percentage: 61, statusText: 'Needs info' },
    date: 'Mar 18, 2023',
    products: [
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-78565',
    amount: 265.86,
    customer: {
      name: 'Anna Lopez',
      avatar: '/img/avatars/24.svg',
    },
    progress: { percentage: 27, statusText: 'In progress' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'V Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
      {
        name: 'Skin Helper',
        image: '/img/illustrations/products/product-6.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-72654',
    amount: 44.99,
    customer: {
      name: 'John Baxter',
      avatar: '/img/avatars/8.svg',
    },
    progress: { percentage: 34, statusText: 'In progress' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45688',
    amount: 529.61,
    customer: {
      name: 'Kendra Wilson',
      avatar: '/img/avatars/10.svg',
    },
    progress: { percentage: 5, statusText: 'Has issues' },
    date: 'Mar 22, 2023',
    products: [
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-42654',
    amount: 175.32,
    customer: {
      name: 'Clarissa Miller',
      avatar: '/img/avatars/5.svg',
    },
    progress: { percentage: 3, statusText: 'Cancelled' },
    date: 'Mar 25, 2023',
    products: [
      {
        name: 'AV Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-42654',
    amount: 68.14,
    customer: {
      name: 'Clarissa Miller',
      avatar: '/img/avatars/5.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 25, 2023',
    products: [
      {
        name: 'AV Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45653',
    amount: 275.62,
    customer: {
      name: 'Josh Meyers',
      avatar: '/img/avatars/15.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 22, 2023',
    products: [
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45652',
    amount: 189.49,
    customer: {
      name: 'Maya Piretti',
      avatar: '/img/avatars/2.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45651',
    amount: 78.12,
    customer: {
      name: 'Lana Henriks',
      avatar: '/img/avatars/4.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45688',
    amount: 529.61,
    customer: {
      name: 'Michael Blair',
      avatar: '/img/avatars/23.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45688',
    amount: 529.61,
    customer: {
      name: 'Kendra Wilson',
      avatar: '/img/avatars/10.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 22, 2023',
    products: [
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
      {
        name: 'AV Face Cream',
        image: '/img/illustrations/products/product-3.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45653',
    amount: 256.11,
    customer: {
      name: 'Marco Ruiz Silva',
      avatar: '/img/avatars/14.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Hand Cream',
        image: '/img/illustrations/products/product-2.svg',
        sku: '',
      },
      {
        name: 'Tonic Drink',
        image: '/img/illustrations/products/product-5.svg',
        sku: '',
      },
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
    ],
  },
  {
    id: 'S-45653',
    amount: 59.99,
    customer: {
      name: 'Denis Nedry',
      avatar: '/img/avatars/13.svg',
    },
    progress: { percentage: 100, statusText: 'Complete' },
    date: 'Mar 21, 2023',
    products: [
      {
        name: 'AV Face Replenisher',
        image: '/img/illustrations/products/product-1.svg',
        sku: '',
      },
    ],
  },
];
