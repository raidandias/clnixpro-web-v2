const props = [
  {
    name: 'position',
    description: 'Determines the position of the toast notification.',
    type: 'string',
    values: [
      'top-center',
      'top-right',
      'top-left',
      'bottom-center',
      'bottom-right',
      'bottom-left',
    ],
    default: 'top-center',
    required: false,
  },
];

export default props;
