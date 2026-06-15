import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';

import React, { type FC, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import Avatar from '@/components/elements/base/avatar/Avatar';

interface PostWrapperProps {
  avatar: string;
  children: ReactNode;
  date: string;
  name: string;
  likes: number;
  isSharable?: boolean;
}

const PostWrapper: FC<PostWrapperProps> = ({
  avatar,
  likes,
  name,
  date,
  children,
  isSharable = false,
}) => {
  return (
    <div className="post flex flex-col items-stretch border-b border-muted-200 py-5 last:border-none dark:border-muted-800 md:flex-row">
      <div className="hidden md:block">
        <div className="relative">
          <Avatar src={avatar} alt="user photo" />
        </div>
      </div>
      <div className="flex-1 md:ms-6">
        <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-center md:gap-0">
          <div className="relative">
            <a className="font-sans text-base font-medium text-muted-800 hover:text-primary-500 dark:text-muted-100 dark:hover:text-primary-500">
              {name}
            </a>
            <span className="block text-xs text-muted-400">{date}</span>
          </div>
          <div className="flex items-center gap-2 md:justify-end">
            <span className="font-sans text-sm text-muted-400">{likes}</span>
            <button
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                likes > 2
                  ? 'border-danger-500 bg-danger-500 text-muted-100 '
                  : 'border-muted-200 bg-white text-muted-400 hover:border-primary-500 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800 dark:hover:border-primary-500'
              }`}
            >
              <Icon icon="ph:heart-duotone" className="h-4 w-4" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-muted-200 bg-white text-muted-400 transition-all duration-300 hover:border-primary-500 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800 dark:hover:border-primary-500">
              <Icon icon="ph:chat-circle-duotone" className="h-4 w-4" />
            </button>
            {isSharable && (
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-muted-200 bg-white text-muted-400 transition-all duration-300 hover:border-primary-500 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800 dark:hover:border-primary-500">
                <Icon icon="ph:share-duotone" className="h-4 w-4" />
              </button>
            )}
            <DropdownAction orientation="end" className="ms-auto md:ms-0">
              <ActionItem
                icon="ph:note-duotone"
                text="Message details"
                subtext="View message details"
              />
              <ActionItem
                icon="ph:pencil-duotone"
                text="Reply"
                subtext="Reply to this message"
              />
              <ActionItem
                icon="ph:lock-duotone"
                text="Lock"
                subtext="Lock this message"
              />
              <ActionItem
                icon="ph:trash-duotone"
                text="Delete"
                subtext="Delete this message"
              />
            </DropdownAction>
          </div>
        </div>
        <div className="my-5 flex max-w-[800px] flex-col gap-4 [&_a]:text-primary-500 [&_p]:text-base [&_p]:text-muted-500 [&_ul]:ms-8 [&_ul]:mt-4 [&_ul]:list-outside [&_ul]:list-disc [&_ul]:text-base [&_ul]:text-muted-500">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PostWrapper;
