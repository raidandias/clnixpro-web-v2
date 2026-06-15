const props = [
  {
    name: 'color',
    description: 'Determines the color of the progress bar.',
    type: 'number',
    values: ['primary', 'info', 'success', 'warning', 'danger'],
    default: 'primary',
    required: false,
  },
  {
    name: 'contrast',
    description: 'Determines the contrast applied to the progress bar track.',
    type: 'string',
    values: ['default', 'contrast'],
    default: 'default',
    required: false,
  },
  {
    name: 'size',
    description: 'Determines the size applied to the progress bar.',
    type: 'string',
    values: ['xs', 'sm', 'md', 'lg', 'xl'],
    default: 'sm',
    required: false,
  },
  {
    name: 'shape',
    description: 'Determines the shapes applied to the progress bar.',
    type: 'string',
    values: ['straight', 'rounded', 'curved', 'full'],
    default: 'full',
    required: false,
  },
  {
    name: 'value',
    description: 'Determines the value of the progress bar.',
    type: 'number',
    values: ['number'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'max',
    description: 'Determines the max value of the progress bar.',
    type: 'number',
    values: ['number'],
    default: '100',
    required: false,
  },
  {
    name: 'classNames',
    description:
      'Determines the additional CSS classes to be added to the progress bar.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
