import React from 'react';
import { Icon } from '@iconify/react';
import { useMailboxContext } from '@/context/MailboxContext';

import Input from '@/components/elements/form/input/Input';
import InboxMessage from './InboxMessage';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import { messages } from '@/data/mailInbox';

const InboxMessages = () => {
  const { toggleMobileSidebar } = useMailboxContext();
  return (
    <div className="absolute top-0 h-full w-full border-e border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950 md:start-0 lg:start-1/4 lg:w-[28%] ltablet:md:start-[32%] ltablet:md:w-[68%] ltablet:lg:start-1/4 ltablet:lg:w-[28%]">
      <div className="header-area flex h-[60px] w-full items-center justify-between border-b border-muted-200 px-5 dark:border-muted-800">
        <div className="flex items-center">
          <button
            onClick={toggleMobileSidebar}
            className="flex h-9 w-9 items-center justify-center text-muted-400 transition-all duration-300 lg:hidden"
          >
            <Icon icon="lucide:arrow-right" className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2 lg:flex-1">
          <Input
            icon="lucide:search"
            type="text"
            color="contrast"
            className="!min-w-[220px]"
            placeholder="Search Inbox..."
          />

          <DropdownAction orientation="end">
            <ActionItem
              icon="ph:bookmark-simple-duotone"
              text="Bookmark"
              subtext="Bookmark selected"
            />
            <ActionItem
              icon="ph:archive-duotone"
              text="Archive"
              subtext="Archive selected"
            />
            <ActionItem
              icon="ph:atom-duotone"
              text="Spam"
              subtext="Mark selected as spam"
            />
            <ActionItem
              icon="ph:trash-duotone"
              text="Delete"
              subtext="Delete selected"
            />
          </DropdownAction>
        </div>
      </div>
      <div className="slimscroll relative h-[calc(100%-60px)] w-full overflow-y-auto">
        {messages.map((msg, index) => (
          <InboxMessage msg={msg} key={index} />
        ))}
      </div>
    </div>
  );
};

export default InboxMessages;
