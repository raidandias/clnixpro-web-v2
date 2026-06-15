interface BestSeller {
  id: string;
  product: {
    image: string;
    name: string;
    price: number;
    orders: number;
    stock: number;
  };
  total: number;
  seller: string;
}

interface TopSeller {
  id: string;
  company: {
    logo: string;
    name: string;
    purpose: string;
    orders: number;
  };
  total: number;
  growth: number;
}

export const bestellers: BestSeller[] = [
  {
    id: 'BS-4521',
    product: {
      image: '/img/illustrations/products/shoe-1.svg',
      name: 'Aurora 5 Sneakers Mark II',
      price: 125.49,
      orders: 3789,
      stock: 153,
    },
    total: 475481.61,
    seller: 'Nitro Inc',
  },
  {
    id: 'BS-9564',
    product: {
      image: '/img/illustrations/products/shoe-2.svg',
      name: 'Vectra Air',
      price: 79.49,
      orders: 2121,
      stock: 18,
    },
    total: 16851.88,
    seller: 'Nitro Inc',
  },
  {
    id: 'BS-6365',
    product: {
      image: '/img/illustrations/products/shoe-3.svg',
      name: 'Redsky 4 sneakers',
      price: 175.99,
      orders: 1376,
      stock: 41,
    },
    total: 242162.24,
    seller: 'Okano',
  },
  {
    id: 'BS-3475',
    product: {
      image: '/img/illustrations/products/shoe-4.svg',
      name: 'Aurora 2x running shoes',
      price: 65.99,
      orders: 1141,
      stock: 278,
    },
    total: 75294.59,
    seller: 'Nitro Inc',
  },
  {
    id: 'BS-2325',
    product: {
      image: '/img/illustrations/products/shoe-5.svg',
      name: 'Aurora Viko running shoes',
      price: 75.99,
      orders: 724,
      stock: 49,
    },
    total: 55016.76,
    seller: 'Flashlite',
  },
];

export const topSellers: TopSeller[] = [
  {
    id: '1',
    company: {
      logo: '/img/icons/logos/nitro.svg',
      name: 'Nitro Inc.',
      purpose: 'Sports shoes',
      orders: 6221,
    },
    total: 739312.61,
    growth: 3.2,
  },
  {
    id: '2',
    company: {
      logo: '/img/icons/logos/okano.svg',
      name: 'Okano',
      purpose: 'Sports shoes',
      orders: 5118,
    },
    total: 534271.12,
    growth: 1.2,
  },
  {
    id: '2',
    company: {
      logo: '/img/icons/logos/flashlite.svg',
      name: 'Flashlite',
      purpose: 'Accessories',
      orders: 2721,
    },
    total: 378193.4,
    growth: 2.9,
  },
  {
    id: '3',
    company: {
      logo: '/img/icons/logos/slicer.svg',
      name: 'Slicer Inc.',
      purpose: 'Accessories',
      orders: 1243,
    },
    total: 219871.13,
    growth: 1.1,
  },
  {
    id: '4',
    company: {
      logo: '/img/icons/logos/spiral.svg',
      name: 'Spiral',
      purpose: 'Sports shoes',
      orders: 918,
    },
    total: 111273.89,
    growth: 4.7,
  },
];
