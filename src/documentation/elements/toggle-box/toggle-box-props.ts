const props = [
  {
    name: 'title',
    description: 'Determines the toggle box title.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: true,
  },
  {
    name: 'shape',
    description: 'Determines the shape (radius) of the toggle box.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the toggle box.',
    type: 'string',
    values: [
      'default',
      'contrast',
      'muted',
      'primary',
      'info',
      'success',
      'warning',
      'danger',
    ],
    default: 'default',
    required: false,
  },
  {
    name: 'growOnExpand',
    description:
      'Determines if the toggle box spacing should grow when expanded.',
    type: 'boolean',
    values: ['boolean'],
    default: 'false',
    required: false,
  },
];

export default props;
