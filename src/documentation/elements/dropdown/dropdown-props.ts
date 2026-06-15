const props = [
  {
    name: 'title',
    description: 'Determines the text inside the dropdown menu.',
    type: 'string',
    values: ['string that describes the dropdown purpose'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'showAll',
    description: 'Determines the link URL inside the dropdown menu header.',
    type: 'string',
    values: ['string that is a valid URL'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'orientation',
    description: 'Determines the orientation of the dropdown menu.',
    type: 'string',
    values: ['start', 'end'],
    default: 'start',
    required: false,
  },
  {
    name: 'shape',
    description:
      'Determines the shape (radius) of the input and the picker dropdown.',
    type: 'string',
    values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
    default: 'smooth',
    required: false,
  },
  {
    name: 'toggleIcon',
    description: 'Determines the icon inside the toggle button.',
    type: 'string',
    values: ['IconifyIcon | string'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'toggleImage',
    description: 'Determines the image inside the toggle button.',
    type: 'string',
    values: ['React.ReactNode'],
    default: 'undefined',
    required: false,
  },
];

export default props;
