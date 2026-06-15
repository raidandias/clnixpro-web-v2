interface Property {
  id: string;
  title: string;
  address: string;
  age: number;
  image: string;
  surface: number;
  amenities: {
    bedrooms: number;
    bathrooms: number;
  };
  agent: {
    name: string;
    photo: string;
    phoneNumber: string;
  };
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Beautiful detached house',
    address: '742 Evergreen Terrace',
    age: 6,
    image: '/img/illustrations/estate/rental-1.svg',
    surface: 187,
    amenities: {
      bedrooms: 2,
      bathrooms: 2,
    },
    agent: {
      name: 'Jessica Morgan',
      photo: '/img/avatars/9.svg',
      phoneNumber: '(555) 555-4321',
    },
  },
  {
    id: '2',
    title: 'Nice little pavilion',
    address: '223 Harbor Street',
    age: 7,
    image: '/img/illustrations/estate/rental-2.svg',
    surface: 123,
    amenities: {
      bedrooms: 2,
      bathrooms: 1,
    },
    agent: {
      name: 'Howard Stern',
      photo: '/img/avatars/20.svg',
      phoneNumber: '(555) 324-2145',
    },
  },
  {
    id: '3',
    title: 'Cozy little house',
    address: '21 Jump Street',
    age: 3,
    image: '/img/illustrations/estate/rental-3.svg',
    surface: 112,
    amenities: {
      bedrooms: 1,
      bathrooms: 1,
    },
    agent: {
      name: 'Melany Smith',
      photo: '/img/avatars/25.svg',
      phoneNumber: '(555) 423-9478',
    },
  },
  {
    id: '4',
    title: 'Mmodernly designed house',
    address: '12 Downing Street',
    age: 8,
    image: '/img/illustrations/estate/rental-6.svg',
    surface: 178,
    amenities: {
      bedrooms: 3,
      bathrooms: 1,
    },
    agent: {
      name: 'Michael Blair',
      photo: '/img/avatars/23.svg',
      phoneNumber: '(555) 765-6547',
    },
  },
  {
    id: '5',
    title: 'Modern and spacious house',
    address: '53 Wall Street',
    age: 12,
    image: '/img/illustrations/estate/rental-4.svg',
    surface: 234,
    amenities: {
      bedrooms: 4,
      bathrooms: 2,
    },
    agent: {
      name: 'Josh Meyers',
      photo: '/img/avatars/15.svg',
      phoneNumber: '(555) 312-8493',
    },
  },
  {
    id: '6',
    title: 'Amazing house with a view',
    address: '44 Madison Avenue',
    age: 6,
    image: '/img/illustrations/estate/rental-5.svg',
    surface: 191,
    amenities: {
      bedrooms: 3,
      bathrooms: 2,
    },
    agent: {
      name: 'Kendra Wilson',
      photo: '/img/avatars/10.svg',
      phoneNumber: '(555) 311-9272',
    },
  },
  {
    id: '7',
    title: 'House with dependance',
    address: '79 Winding Way',
    age: 10,
    image: '/img/illustrations/estate/rental-7.svg',
    surface: 149,
    amenities: {
      bedrooms: 2,
      bathrooms: 1,
    },
    agent: {
      name: 'John Baxter',
      photo: '/img/avatars/8.svg',
      phoneNumber: '(555) 783-3938',
    },
  },
  {
    id: '8',
    title: 'Single guy house',
    address: '56 E. Sunnyslope Lane',
    age: 5,
    image: '/img/illustrations/estate/rental-8.svg',
    surface: 89,
    amenities: {
      bedrooms: 1,
      bathrooms: 1,
    },
    agent: {
      name: 'Jessica Morgan',
      photo: '/img/avatars/9.svg',
      phoneNumber: '(555) 555-4321',
    },
  },
  {
    id: '9',
    title: 'Nice family house',
    address: '112 W. Sunnyslope Lane',
    age: 5,
    image: '/img/illustrations/estate/rental-9.svg',
    surface: 225,
    amenities: {
      bedrooms: 4,
      bathrooms: 2,
    },
    agent: {
      name: 'Clarissa Miller',
      photo: '/img/avatars/5.svg',
      phoneNumber: '(555) 555-3827',
    },
  },
  {
    id: '10',
    title: 'Sleek City Apartment',
    address: '27 Downtown Avenue',
    age: 3,
    image: '/img/illustrations/estate/rental-1.svg',
    surface: 95,
    amenities: {
      bedrooms: 1,
      bathrooms: 1,
    },
    agent: {
      name: 'Sarah Davis',
      photo: '/img/avatars/19.svg',
      phoneNumber: '(555) 123-4567',
    },
  },
  {
    id: '11',
    title: 'Quaint Suburban Bungalow',
    address: '33 Oakwood Street',
    age: 5,
    image: '/img/illustrations/estate/rental-2.svg',
    surface: 135,
    amenities: {
      bedrooms: 2,
      bathrooms: 1,
    },
    agent: {
      name: 'Matthew White',
      photo: '/img/avatars/13.svg',
      phoneNumber: '(555) 234-5678',
    },
  },
  {
    id: '12',
    title: 'Luxury Beachfront Villa',
    address: '7 Ocean View Drive',
    age: 7,
    image: '/img/illustrations/estate/rental-3.svg',
    surface: 300,
    amenities: {
      bedrooms: 4,
      bathrooms: 3,
    },
    agent: {
      name: 'Olivia Moore',
      photo: '/img/avatars/22.svg',
      phoneNumber: '(555) 345-6789',
    },
  },
  {
    id: '13',
    title: 'Charming Cottage by the Lake',
    address: '45 Lakeshore Lane',
    age: 9,
    image: '/img/illustrations/estate/rental-4.svg',
    surface: 160,
    amenities: {
      bedrooms: 2,
      bathrooms: 1,
    },
    agent: {
      name: 'Robert Green',
      photo: '/img/avatars/16.svg',
      phoneNumber: '(555) 456-7890',
    },
  },
  {
    id: '14',
    title: 'Historic Downtown Townhouse',
    address: '22 Heritage Square',
    age: 8,
    image: '/img/illustrations/estate/rental-5.svg',
    surface: 190,
    amenities: {
      bedrooms: 3,
      bathrooms: 2,
    },
    agent: {
      name: 'Megan Clark',
      photo: '/img/avatars/2.svg',
      phoneNumber: '(555) 567-8901',
    },
  },
  {
    id: '15',
    title: 'Elegant Riverside Mansion',
    address: '66 Riverside Road',
    age: 12,
    image: '/img/illustrations/estate/rental-6.svg',
    surface: 400,
    amenities: {
      bedrooms: 5,
      bathrooms: 4,
    },
    agent: {
      name: 'Daniel Harris',
      photo: '/img/avatars/18.svg',
      phoneNumber: '(555) 678-9012',
    },
  },
  {
    id: '16',
    title: 'Modern City Penthouse',
    address: '18 Skyline Avenue',
    age: 4,
    image: '/img/illustrations/estate/rental-7.svg',
    surface: 250,
    amenities: {
      bedrooms: 3,
      bathrooms: 2,
    },
    agent: {
      name: 'Emily Wilson',
      photo: '/img/avatars/25.svg',
      phoneNumber: '(555) 789-0123',
    },
  },
  {
    id: '17',
    title: 'Countryside Farmhouse',
    address: '55 Meadowview Lane',
    age: 15,
    image: '/img/illustrations/estate/rental-8.svg',
    surface: 320,
    amenities: {
      bedrooms: 4,
      bathrooms: 2,
    },
    agent: {
      name: 'William Taylor',
      photo: '/img/avatars/3.svg',
      phoneNumber: '(555) 890-1234',
    },
  },
  {
    id: '18',
    title: 'Mountain View Chalet',
    address: '12 Summit Road',
    age: 6,
    image: '/img/illustrations/estate/rental-9.svg',
    surface: 280,
    amenities: {
      bedrooms: 3,
      bathrooms: 2,
    },
    agent: {
      name: 'Sophia Lewis',
      photo: '/img/avatars/4.svg',
      phoneNumber: '(555) 901-2345',
    },
  },
  {
    id: '19',
    title: 'Waterfront Retreat',
    address: '41 Lakeside Drive',
    age: 10,
    image: '/img/illustrations/estate/rental-1.svg',
    surface: 200,
    amenities: {
      bedrooms: 3,
      bathrooms: 2,
    },
    agent: {
      name: 'Chris Anderson',
      photo: '/img/avatars/11.svg',
      phoneNumber: '(555) 012-3456',
    },
  },
  {
    id: '20',
    title: 'Urban Studio Apartment',
    address: '101 City Center Plaza',
    age: 2,
    image: '/img/illustrations/estate/rental-2.svg',
    surface: 75,
    amenities: {
      bedrooms: 1,
      bathrooms: 1,
    },
    agent: {
      name: 'Sophie Turner',
      photo: '/img/avatars/21.svg',
      phoneNumber: '(555) 123-4567',
    },
  },
];
