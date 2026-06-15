const props = [
  {
    name: 'modules',
    description: 'Loads optionnal modules for swiper.',
    type: 'array[]',
    values: [
      'Pagination',
      'Navigation',
      'EffectFade',
      'EffectCoverflow',
      'Mousewheel',
      'Autoplay',
      'Scrollbar',
      'Thumbs',
    ],
    default: 'undefined',
    required: false,
  },
  {
    name: 'effect',
    description: 'Determines an effect to use with swiper.',
    type: 'string',
    values: ['EffectFade', 'EffectCoverflow'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'loop',
    description:
      'Determines if the slider should be looped when reaching the end.',
    type: 'boolean',
    values: ['boolean'],
    default: 'false',
    required: false,
  },
  {
    name: 'spaceBetween',
    description: 'Determines the distance between slides in px.',
    type: 'number',
    values: ['number'],
    default: '0',
    required: false,
  },
  {
    name: 'speed',
    description: 'Duration of transition between slides (in ms).',
    type: 'number',
    values: ['number'],
    default: '300',
    required: false,
  },
  {
    name: 'breakpoints',
    description:
      'Allows to set different parameter for different responsive breakpoints (screen sizes).',
    type: 'object',
    values: ['object'],
    default: 'undefined',
    required: false,
  },
];

export default props;
