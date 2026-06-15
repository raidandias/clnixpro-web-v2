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
    name: 'startIcon',
    description: 'Determines the icon inserted in the knob start position.',
    type: 'string | iconifyIcon',
    values: [
      'A string passed to the Icon element, a component imported from the iconify library',
    ],
    default: 'lucide:check',
    required: false,
  },
  {
    name: 'endIcon',
    description: 'Determines the icon inserted in the knob end position.',
    type: 'string | iconifyIcon',
    values: [
      'A string passed to the Icon element, a component imported from the iconify library',
    ],
    default: 'lucide:lock',
    required: false,
  },
  {
    name: 'startColor',
    description:
      'Determines the color applied to the switch knob in start position.',
    type: 'string',
    values: ['default', 'primary', 'info', 'success', 'warning', 'danger'],
    default: 'primary',
    required: false,
  },
  {
    name: 'endColor',
    description:
      'Determines the color applied to the switch knob in end position.',
    type: 'string',
    values: ['default', 'primary', 'info', 'success', 'warning', 'danger'],
    default: 'danger',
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
