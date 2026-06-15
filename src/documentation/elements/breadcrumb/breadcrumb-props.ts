const props = [
  {
    name: 'items',
    description: 'Describes breacrumb items passed to the component.',
    type: 'array',
    values: ['An array of breadcrumb items.'],
    default: 'undefined',
    required: true,
  },
  {
    name: 'item.title',
    description: 'Defines the breadcrumb item title.',
    type: 'string',
    values: ['A string representing the breadcrumb item title.'],
    default: 'undefined',
    required: true,
  },
  {
    name: 'item.href',
    description: 'Defines the breadcrumb item link target.',
    type: 'string',
    values: ['A string representing the breadcrumb item link target.'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'item.icon',
    description: 'Defines an icon to add to the breacrumb item.',
    type: 'IconifyIcon | string',
    values: ['A string or an IconifyIcon representing the item icon.'],
    default: 'undefined',
    required: false,
  },
  {
    name: 'separator',
    description: 'Determines the icon separator between breacrumb items.',
    type: 'string',
    values: ['slash', 'chevron', 'dot', 'arrow'],
    default: 'md',
    required: false,
  },
];

export default props;
