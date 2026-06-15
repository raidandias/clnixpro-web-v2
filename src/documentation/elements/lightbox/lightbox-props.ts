const props = [
  {
    name: 'lighbox',
    description: 'The state that represents the lightbox instance.',
    type: 'boolean',
    values: ['true', 'false'],
    default: 'false',
    required: true,
  },
  {
    name: 'setLightbox',
    description: 'Method that toggles the lightbox visibility.',
    type: '(value: boolean) => void',
    values: ['true', 'false'],
    default: 'false',
    required: true,
  },
];

export default props;
