const props = [
  {
    name: 'size',
    description:
      'Determines the pixel height and width of the progress circle.',
    type: 'number',
    values: ['number'],
    default: '60',
    required: false,
  },
  {
    name: 'contrast',
    description:
      'Determines the contrast applied to the progress circle track.',
    type: 'string',
    values: ['default', 'contrast'],
    default: 'default',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the progress circle.',
    type: 'string',
    values: ['none', 'primary', 'info', 'success', 'warning', 'danger'],
    default: 'none',
    required: false,
  },
  {
    name: 'thickness',
    description: 'Determines the stroke thickness of the progress circle.',
    type: 'number',
    values: ['number'],
    default: '4',
    required: false,
  },
  {
    name: 'value',
    description: 'Determines the value of the progress circle.',
    type: 'number',
    values: ['number'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'max',
    description: 'Determines the max value of the progress circle.',
    type: 'number',
    values: ['number'],
    default: '100',
    required: false,
  },
  {
    name: 'classNames',
    description:
      'Determines the additional CSS classes to be added to the progress circle.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
