const props = [
  {
    name: 'checked',
    description: 'Determines the state of the checked attribute.',
    type: 'boolean',
    values: ['boolean'],
    default: 'false',
    required: true,
  },
  {
    name: 'label',
    description: 'Determines the checkbox label text.',
    type: 'string',
    values: ['a string passed to the checkbox label prop'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'onChange',
    description: 'Determines the function passed to the change event handler.',
    type: '() => void',
    values: ['() => void'],
    default: 'undefined',
    required: true,
  },
];

export default props;
