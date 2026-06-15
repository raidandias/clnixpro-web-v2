const props = [
  {
    name: 'src',
    description: 'Determines the avatar image url.',
    type: 'string',
    values: [
      'A string with the url of the image. If not provided, the component will render a text placeholder.',
    ],
    default: 'undefined',
    required: false,
  },
  {
    name: 'text',
    description: 'Determines the avatar text placeholder.',
    type: 'string',
    values: ['A string that is shown when no image src is provided.'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'alt',
    description: 'Determines the avatar image alt text.',
    type: 'string',
    values: [
      'A string with the text to be injected in the image alt attribute.',
    ],
    default: 'undefined',
    required: false,
  },
  {
    name: 'shape',
    description: 'Determines the shape (radius) of the avatar.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'size',
    description: 'Determines the size of the avatar.',
    type: 'string',
    values: ['xxxs', 'xxs', 'xs', 'sm', 'md', 'lg', 'xl'],
    default: 'md',
    required: false,
  },
  {
    name: 'mask',
    description:
      'Determines the svg mask to apply to the avatar. Only works with the straight shape.',
    type: 'string',
    values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'color',
    description: 'Determines the color applied to the avatar.',
    type: 'string',
    values: ['default', 'primary', 'info', 'success', 'warning', 'danger'],
    default: 'default',
    required: false,
  },
];

export default props;
