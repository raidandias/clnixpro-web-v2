import React, { type FC } from 'react';

interface TileProps {
  color?: TileColor;
  category: string;
  eventCount: number;
  link?: string;
}

type TileColor = keyof typeof tileColors;

const tileColors = {
  default: 'border-muted-200 dark:border-muted-800',
  primary: 'border-primary-500',
  info: 'border-info-500',
  success: 'border-success-500',
  warning: 'border-warning-500',
  danger: 'border-danger-500',
};

const Tile: FC<TileProps> = ({
  color = 'default',
  category,
  eventCount = 0,
  link = '',
}) => {
  if (!category) {
    throw new Error('category prop is required!');
  }

  const targetClass = 'is-' + color;
  return (
    <a
      href={link}
      className="block rounded-lg border border-muted-200 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:hover:shadow-muted-800/20"
    >
      <div
        className={`${targetClass} h-6 w-6 rounded-full border-[3px] ${tileColors[color]}`}
      ></div>
      <div className="mt-8 font-sans">
        <span className="block text-base font-medium text-muted-800 dark:text-muted-100">
          {category}
        </span>
        <span className="block text-sm text-muted-500">
          {eventCount} Events
        </span>
      </div>
    </a>
  );
};

export default Tile;
