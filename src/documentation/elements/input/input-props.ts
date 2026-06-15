const props = [
  {
    name: 'value',
    description: 'Determines the input value.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'label',
    description: 'Determines the text inside the input label.',
    type: 'string',
    values: ['string that describes the purpose of the input'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'shape',
    description:
      'Determines the shape (radius) of the input and the picker dropdown.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'size',
    description: 'Determines the size and padding of the input.',
    type: 'string',
    values: ['sm', 'md', 'lg'],
    default: 'md',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the input.',
    type: 'string',
    values: ['default', 'contrast', 'muted', 'mutedContrast'],
    default: 'default',
    required: false,
  },
  {
    name: 'icon',
    description: 'Determines if an icon should be attached to the input.',
    type: 'string',
    values: ['IconifyIcon | string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'error',
    description:
      'Determines the text inside the error text. Hides it if the value is undefined.',
    type: 'string',
    values: ['string that describes the input error'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'loading',
    description: 'Puts the input into a loading state.',
    type: 'boolean',
    values: ['boolean'],
    default: 'false',
    required: false,
  },
  {
    name: 'onChange',
    description: 'Determines the function passed to the change event handler.',
    type: '() => void',
    values: ['() => void'],
    default: 'undefined',
    required: false,
  },
];

export default props;
