const props = [
  {
    name: 'placement',
    description: 'Determines the placement of the popover component.',
    type: 'string',
    values: [
      'top',
      'top-start',
      'top-end',
      'bottom',
      'bottom-start',
      'bottom-end',
      'left',
      'left-start',
      'left-end',
      'right',
      'right-start',
      'right-end',
    ],
    default: 'bottom',
    required: false,
  },
  {
    name: 'content',
    description:
      'Determines the content injected inside the popover content slot.',
    type: 'React.ReactNode',
    values: ['ReactNode'],
    default: 'undefined',
    required: false,
  },
];

export default props;
