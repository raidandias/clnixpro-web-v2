const props = [
  {
    name: 'value',
    description: 'Determines the textarea value.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'label',
    description: 'Determines the text inside the textarea label.',
    type: 'string',
    values: ['string that describes the purpose of the textarea'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'shape',
    description: 'Determines the shape (radius) of the textarea.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the textarea.',
    type: 'string',
    values: ['default', 'contrast', 'muted', 'mutedContrast'],
    default: 'default',
    required: false,
  },
  {
    name: 'error',
    description:
      'Determines the text inside the error text. Hides it if the value is undefined.',
    type: 'string',
    values: ['string that describes the textarea error'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'loading',
    description: 'Puts the textarea into a loading state.',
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
