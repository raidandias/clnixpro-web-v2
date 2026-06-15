const props = [
  {
    name: 'velocity',
    description: 'Determines the scrolling speed of the marquee component.',
    type: 'number',
    values: ['number'],
    default: '30',
    required: false,
  },
  {
    name: 'direction',
    description: 'Determines the scrolling direction of the marquee component.',
    type: 'string',
    values: ['rtl', 'ltr'],
    default: 'rtl',
    required: false,
  },
];

export default props;
