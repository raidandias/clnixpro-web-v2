const props = [
  {
    name: 'avatars',
    description: 'An array of avatars passed to the component.',
    type: 'arrays',
    values: ['An array passed to the component to render a list of avatars.'],
    default: 'undefined',
    required: true,
  },
  {
    name: 'limit',
    description: 'Determines the number of avatars to display.',
    type: 'number',
    values: ['A number that determines when to display the avatar count.'],
    default: '4',
    required: false,
  },
  {
    name: 'size',
    description: 'Determines the size of the avatars.',
    type: 'string',
    values: ['xxxs', 'xxs', 'xs', 'sm', 'md', 'lg', 'xl'],
    default: 'md',
    required: false,
  },
];

export default props;
