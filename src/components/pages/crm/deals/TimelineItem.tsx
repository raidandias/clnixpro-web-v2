import React, { type FC, type ReactNode } from 'react';
import Image from 'next/image';
import { Icon, type IconifyIcon } from '@iconify/react';

interface TimelineItemProps {
  icon?: IconifyIcon | string;
  imageIcon?: string;
  children?: ReactNode;
  isHightlighted?: boolean;
  attachment?: { image: string; title: string; uploadTime: string };
}

const TimelineItem: FC<TimelineItemProps> = ({
  icon,
  imageIcon,
  children,
  isHightlighted = false,
  attachment,
}) => {
  return (
    <li className="relative flex items-center gap-5 pb-5 after:absolute after:start-[19px] after:top-1/2 after:h-full after:w-[1.6px] after:bg-muted-200 after:content-[''] last:after:h-[100px] dark:after:bg-muted-800">
      <div className="relative z-[1] flex h-10 w-10 items-center justify-center rounded-full border border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950">
        {!!icon && <Icon icon={icon} className="h-4 w-4 text-primary-500" />}
        {!!imageIcon && !icon && (
          <Image
            src={imageIcon}
            height={32}
            width={32}
            className="rounded-full"
            alt="user photo"
          />
        )}
      </div>
      <div
        className={`relative flex-1 overflow-hidden rounded-lg border ${
          isHightlighted
            ? 'border-primary-500 bg-primary-500/10'
            : 'border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950'
        }`}
      >
        {children}

        {!!attachment && !children && (
          <div className="p-6">
            <div className="flex items-center gap-3">
              <Image
                height={40}
                width={40}
                className="rounded-md"
                src={attachment.image}
                alt=""
              />
              <div>
                <span className="block">
                  <a className="font-sans text-base text-muted-800 dark:text-muted-100">
                    {attachment.title}
                  </a>
                </span>
                <span className="block text-xs text-muted-400">
                  {attachment.uploadTime}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </li>
  );
};

export default TimelineItem;
