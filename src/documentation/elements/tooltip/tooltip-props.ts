const props = [
  {
    name: 'position',
    description: 'Determines the tooltip position.',
    type: 'string',
    values: ['top', 'bottom', 'start', 'end'],
    default: 'top',
    required: false,
  },
  {
    name: 'content',
    description: 'Determines the text content inside the tooltip.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'classNames',
    description: 'Additional classes to be added to the tooltip.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
