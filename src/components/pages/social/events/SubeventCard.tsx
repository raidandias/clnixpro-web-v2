import Avatar from '@/components/elements/base/avatar/Avatar';
import type { SubEvent } from '@/types';
import React, { type FC } from 'react';

interface SubeventCardProps {
  event: SubEvent;
  color?: Color;
}

type Color = keyof typeof Colors;

const Colors = {
  default: 'border-muted-200 dark:border-muted-800',
  primary: 'border-primary-500',
  info: 'border-info-500',
  success: 'border-success-500',
  warning: 'border-warning-500',
  danger: 'border-danger-500',
};

const SubeventCard: FC<SubeventCardProps> = ({ event, color = 'default' }) => {
  if (!event) {
    throw new Error('event prop is required!');
  }

  const targetClass = 'is-' + color;
  return (
    <div className="group rounded-lg border border-muted-200 bg-white transition-all duration-300 hover:shadow-lg hover:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:hover:shadow-muted-800/20">
      <div className="front-face block min-h-[275px] animate-[fadeInUp_.5s_both] opacity-0 group-hover:hidden">
        <div
          className={`${targetClass} mb-16 mt-5 flex items-center gap-3 border-l-2 ps-8 ${Colors[color]}`}
        >
          <div className="font-sans text-4xl leading-[54px] text-muted-800 dark:text-muted-100">
            {event.date.day}
          </div>
          <div className="leading-tight">
            <span className="block font-sans text-base font-medium text-muted-800 dark:text-muted-100">
              {event.date.dayOfWeek}
            </span>
            <span className="block text-sm text-muted-500">
              {event.date.month} {event.date.year}
            </span>
          </div>
        </div>
        <div className="mx-10 w-full leading-tight">
          <span className="block font-sans text-base font-medium text-muted-800 dark:text-muted-100">
            {event.title}
          </span>
          <span className="block text-xs text-muted-400">
            Starts at {event.time}
          </span>
        </div>
        <div className="mt-4 flex items-center p-10 pt-0">
          <div className="flex items-center gap-3">
            {event.participants.slice(0, 3).map((avatar, index) => (
              <Avatar key={index} size="xxs" src={avatar} alt="user photo" />
            ))}
            {event.participants.length > 3 && (
              <Avatar size="xxs" text={`+${event.participants.length - 3}`} />
            )}
          </div>
        </div>
      </div>
      <div className="relative hidden min-h-[295px] animate-[fadeInUp_.5s_both] p-5 opacity-0 group-hover:block">
        <div className="absolute start-0 top-0 flex h-full w-full items-center justify-center p-5">
          <div className="event-summary">
            <span className="mb-2 block font-sans font-medium text-muted-800 dark:text-muted-100">
              Event Summary
            </span>
            <p className="text-sm text-muted-500">{event.summary}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubeventCard;
