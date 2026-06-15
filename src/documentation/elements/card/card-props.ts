const props = [
  {
    name: 'shape',
    description: 'Determines the shape (radius) of the card.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the card.',
    type: 'string',
    values: [
      'default',
      'contrast',
      'muted',
      'mutedContrast',
      'primary',
      'info',
      'success',
      'warning',
      'danger',
    ],
    default: 'default',
    required: false,
  },
  {
    name: 'shadow',
    description:
      'Determines if the card should have a colored shadow on hover.',
    type: 'string',
    values: ['none', 'flat', 'hover'],
    default: 'none',
    required: false,
  },
];

export default props;
