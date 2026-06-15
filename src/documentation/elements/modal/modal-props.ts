const props = [
  {
    name: 'open',
    description: 'Determines if the modal is open or not.',
    type: 'boolean',
    values: ['boolean'],
    default: 'false',
    required: false,
  },
  {
    name: 'size',
    description: 'Determines the size and padding of the button.',
    type: 'string',
    values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
    default: 'md',
    required: false,
  },
  {
    name: 'classes.wrapper',
    description: 'Determines classNames to be added to the modal wrapper.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'classes.backdrop',
    description: 'Determines classNames to be added to the modal backdrop.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'classes.dialog',
    description: 'Determines classNames to be added to the modal dialog.',
    type: 'string',
    values: ['string'],
    default: 'undefined',
    required: false,
  },
];

export default props;
