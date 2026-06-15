const props = [
  {
    name: 'label',
    description: 'Determines the text inside the message label.',
    type: 'string',
    values: ['string that describes the purpose of the message'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the message.',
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
    name: 'shape',
    description: 'Determines the shape (radius) of the message.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'icon',
    description: 'Determines if an icon should be attached to the message.',
    type: 'string',
    values: ['IconifyIcon | string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
