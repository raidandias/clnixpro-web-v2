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
    name: 'id',
    description: 'Determines the switch id attribute.',
    type: 'string',
    values: ['a string passed to the id attribute'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the switch.',
    type: 'string',
    values: ['default', 'primary', 'info', 'success', 'warning', 'danger'],
    default: 'default',
    required: false,
  },
  {
    name: 'label',
    description: 'Determines the switch label text.',
    type: 'string',
    values: ['a string passed to the switch label prop'],
    default: 'undefined',
    required: true,
  },
  {
    name: 'sublabel',
    description: 'Determines if the switch should display a sublabel.',
    type: 'string',
    values: ['a string passed to the switch sublabel prop'],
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
