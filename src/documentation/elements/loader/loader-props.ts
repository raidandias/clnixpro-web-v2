const props = [
  {
    name: 'size',
    description: 'Determines the pixel height and width of the loader.',
    type: 'number',
    values: ['number'],
    default: '50',
    required: false,
  },
  {
    name: 'thickness',
    description: 'Determines the stroke thickness of the loader.',
    type: 'number',
    values: ['number'],
    default: '5',
    required: false,
  },
  {
    name: 'classNames',
    description:
      'Determines the additional CSS classes to be added to the loader.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
