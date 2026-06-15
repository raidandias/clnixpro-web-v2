const props = [
  {
    name: 'icon',
    description: 'Determines the icon to show.',
    type: 'string | IconifyIcon',
    values: ['string', 'IconifyIcon'],
    default: 'undefined',
    required: true,
  },
  {
    name: 'width',
    description: 'Determines the width of the icon.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'height',
    description: 'Determines the height of the icon.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
