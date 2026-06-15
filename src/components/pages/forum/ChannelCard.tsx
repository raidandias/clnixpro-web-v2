import React, { type FC } from 'react';
import Link from 'next/link';
import { Icon, type IconifyIcon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';

interface ChannelCardProps {
  icon: IconifyIcon | string;
  name: string;
  about: string;
  newMessageCount?: number;
  topicsCount: number;
  contributors: string[];
}

const ChannelCard: FC<ChannelCardProps> = ({
  icon,
  name,
  about,
  newMessageCount = 0,
  topicsCount,
  contributors,
}) => {
  return (
    <Link
      href="/content-forum-channel"
      className="group flex cursor-pointer flex-col items-center gap-3 rounded-lg border border-muted-200 bg-white p-5 no-underline transition-shadow duration-300 hover:!border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:hover:shadow-muted-800/20 sm:flex-row"
    >
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full text-muted-400 transition-all duration-300 group-hover:bg-primary-500/10 group-hover:text-primary-500">
        <Icon icon={icon} className="h-6 w-6" />
        {!!newMessageCount && (
          <div className="absolute -end-1.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-primary-500 dark:border-muted-900">
            <span className="relative block font-sans text-[0.55rem] font-medium leading-none text-white">
              {newMessageCount}
            </span>
          </div>
        )}
      </div>
      <div className="text-center font-sans md:text-start">
        <span className="block text-base font-medium text-muted-800 dark:text-muted-100">
          {name}
        </span>
        <span className="block text-sm text-muted-400">{about}</span>
      </div>
      <div className="my-2.5 text-center leading-tight md:my-0 md:me-5 md:ms-auto">
        <span className="block text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
          Topics
        </span>
        <span className="block font-sans font-normal text-muted-400">
          {topicsCount}
        </span>
      </div>
      <div className="flex min-w-[120px] items-center justify-center md:justify-end">
        <div className="flex items-center">
          {contributors.slice(0, 3).map((avatar, index) => (
            <Avatar
              key={index}
              overlaps
              size="xs"
              src={avatar}
              alt="user photo"
            />
          ))}

          {contributors.length > 3 && (
            <Avatar overlaps size="xs" text={`+${contributors.length - 3}`} />
          )}
        </div>
      </div>
    </Link>
  );
};

export default ChannelCard;
