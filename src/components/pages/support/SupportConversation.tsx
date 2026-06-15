import React, { type FC, type ReactNode } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

interface SupportConversationProps {
  avatar: string;
  children: ReactNode;
  timestamp: string;
}

const SupportConversation: FC<SupportConversationProps> = ({
  avatar,
  children,
  timestamp,
}) => {
  return (
    <div className="group w-full">
      <div className="flex items-stretch gap-5 group-odd:flex-row-reverse group-even:flex-row">
        <div>
          <Image
            className="block rounded-full "
            height={50}
            width={50}
            src={avatar}
            alt="user photo"
          />
        </div>
        <div className="after::top-[25px] relative w-full rounded-[.65rem] border border-muted-200 p-8 before:pointer-events-none before:absolute before:top-[25px] before:-mt-[9px] before:h-0 before:w-0 before:border-[9px] before:border-muted-200/0 before:content-[''] after:pointer-events-none after:absolute after:top-[25px] after:-mt-2 after:h-0 after:w-0 after:border-[8px] after:border-white/0 after:content-[''] group-odd:bg-muted-200/80 group-odd:before:start-full group-odd:before:border-l-muted-200 group-odd:after:start-full group-odd:after:border-l-muted-200/80 group-even:bg-white group-even:before:end-full group-even:before:border-r-muted-200 group-even:after:end-full group-even:after:border-r-white dark:border-muted-800 dark:group-odd:bg-muted-800 dark:group-odd:before:border-l-muted-800 dark:group-odd:after:border-l-muted-800 dark:group-even:bg-muted-950 dark:group-even:before:border-r-muted-800  dark:group-even:after:border-r-muted-950">
          <div className="content [&_p]:mb-2 [&_p]:text-muted-500 dark:[&_p]:text-muted-400">
            {children}
          </div>
        </div>
      </div>
      <div className="my-2 flex items-center justify-between group-odd:me-16 group-even:ms-16">
        <span className="timestamp ms-2 block text-[.85rem] text-muted-400">
          {timestamp}
        </span>
        <div className="flex items-center">
          <a className="group/control mx-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 hover:bg-white dark:hover:bg-muted-800">
            <Icon
              className="h-4 w-4 text-muted-400 transition-colors duration-300 group-hover/control:text-primary-500 dark:group-hover/control:text-muted-100"
              icon="ph:lock-duotone"
            />
          </a>
          <a className="group/control mx-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 hover:bg-white dark:hover:bg-muted-800">
            <Icon
              className="h-4 w-4 text-muted-400 transition-colors duration-300 group-hover/control:text-primary-500 dark:group-hover/control:text-muted-100"
              icon="ph:envelope-open-duotone"
            />
          </a>
          <a className="group/control mx-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 hover:bg-white dark:hover:bg-muted-800">
            <Icon
              className="h-4 w-4 text-muted-400 transition-colors duration-300 group-hover/control:text-primary-500 dark:group-hover/control:text-muted-100"
              icon="ph:flag-duotone"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default SupportConversation;
