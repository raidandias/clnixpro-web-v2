import React, { type FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import type { Topic } from '@/types';

interface TopicCardProps {
  topic: Topic;
}

const TopicCard: FC<TopicCardProps> = ({ topic }) => {
  return (
    <div
      className={`flex w-full flex-col items-center gap-4 rounded-lg border border-muted-200 p-4 transition-all duration-300 dark:border-muted-800 md:flex-row ${
        topic.isPinned
          ? 'bg-muted-100 dark:bg-muted-950/70'
          : 'bg-white dark:bg-muted-950'
      }`}
    >
      <div className="relative">
        <Avatar size="xs" src={topic.owner.avatar} alt="user photo" />
      </div>
      <div className="font-sans leading-tight">
        <Link
          href="/content-forum-topic"
          className="relative block text-center text-sm font-normal text-muted-800 transition-colors duration-300 hover:text-primary-500 dark:text-muted-100 dark:hover:text-primary-500 md:text-start"
        >
          {topic.isPinned ? 'Sticky: ' + topic.title : topic.title}
        </Link>
        <div className="my-3 flex items-center justify-center gap-1 text-xs text-muted-400 md:my-0 md:justify-start">
          {topic.date}, by
          <Link
            href="#"
            className="font-normal text-primary-500 underline-offset-4 hover:underline"
          >
            {topic.owner.name}
          </Link>
        </div>
      </div>
      <div className="mx-5 flex w-full items-center justify-between gap-5 md:me-0 md:ms-auto md:w-auto md:justify-start">
        {topic.isPinned && (
          <Icon
            icon="ph:envelope-duotone"
            className="hidden h-6 w-6 text-muted-400 md:block"
          />
        )}
        {topic.isLocked && (
          <Icon
            icon="ph:lock-duotone"
            className="hidden h-6 w-6 text-muted-300 dark:text-muted-500 md:block"
          />
        )}
        <div className="text-center leading-[1.2]">
          <span className="block text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
            Replies
          </span>
          <span className="block font-sans font-normal text-muted-400">
            {topic.replies}
          </span>
        </div>
        <div className="flex items-center gap-3 md:hidden lg:flex">
          <Image
            src={topic.lastReply.image}
            height={26}
            width={26}
            className="rounded-full"
            alt="user photo"
          />
          <div className="min-w-[90px] font-sans leading-tight">
            <span className="block text-sm text-muted-800 dark:text-muted-100">
              Last reply
            </span>
            <span className="block text-xs text-muted-400">
              {topic.lastReply.date}
            </span>
          </div>
        </div>

        <DropdownAction orientation="end" className="ms-2">
          <ActionItem
            icon="ph:note-duotone"
            text="View Topic"
            subtext="Open this topic"
          />
          <ActionItem
            icon="ph:pencil-duotone"
            text="Edit"
            subtext="Edit this topic"
          />
          <ActionItem
            icon="ph:lock-duotone"
            text="Lock"
            subtext="Lock this topic"
          />
          <ActionItem
            icon="ph:trash-duotone"
            text="Delete"
            subtext="Delete this topic"
          />
        </DropdownAction>
      </div>
    </div>
  );
};

export default TopicCard;
