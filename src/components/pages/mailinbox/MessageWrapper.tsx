import React, { type FC } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { useMailboxContext } from '@/context/MailboxContext';

import ReplyBox from './ReplyBox';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Attachment from './Attachment';
import type { MailboxMessage } from '@/types';

interface MessageWrapperProps {
  children?: React.ReactNode;
  sender: MailboxMessage;
}

const MessageWrapper: FC<MessageWrapperProps> = ({ children, sender }) => {
  const { activeMessage, isMobileMessageActive, setIsMobileMessageActive } =
    useMailboxContext();

  const messageId = `message-${sender.id}`;

  return (
    <div
      className={`${messageId} ${
        activeMessage === messageId ? 'block' : 'hidden'
      } absolute start-0 top-0 z-10 h-full w-full animate-[fadeInLeft_.5s_forwards] transition-all duration-300 lg:start-[53%] lg:w-[47%] ltablet:end-0 ltablet:start-auto ltablet:w-[68%] ${
        isMobileMessageActive
          ? 'translate-x-0'
          : '!-translate-x-full lg:!translate-x-0'
      }`}
    >
      <div className="flex h-[60px] items-center gap-2 border-b border-muted-200 bg-white px-5 dark:border-muted-800 dark:bg-muted-950">
        <Image
          className="h-9 w-9 rounded-full"
          height={44}
          width={44}
          src={sender.avatar}
          alt="sender photo"
        />
        <div className="relative font-sans">
          <span className="block text-base font-normal text-muted-800 dark:text-muted-100">
            {sender.content}
          </span>
        </div>
        <div className="me-3 ms-auto hidden items-center justify-center gap-1 lg:flex">
          <Icon icon="ph:paperclip-duotone" className="text-muted-400" />
          <span className="text-mutedd-400 block">
            {sender.attachments.length}
          </span>
        </div>
        <DropdownAction orientation="end" className="ms-auto lg:ms-0">
          <ActionItem
            icon="ph:arrow-arc-left-duotone"
            text="Forward"
            subtext="Forward this message"
          />
          <ActionItem
            icon="ph:arrow-bend-left-down-duotone"
            text="Transfer"
            subtext="Transfer this message"
          />
          <ActionItem
            icon="ph:bookmark-simple-duotone"
            text="Bookmark"
            subtext="Bookmark this message"
          />
        </DropdownAction>

        <button
          onClick={() => setIsMobileMessageActive(false)}
          className="flex h-9 w-9 items-center justify-center text-muted-400 transition-all duration-300 lg:hidden"
        >
          <Icon icon="lucide:x" className="h-4 w-4" />
        </button>
      </div>
      <div className="slimscroll relative h-[calc(100%-60px)] w-full overflow-y-auto bg-white dark:bg-muted-950">
        <div className="message-inner border-b border-muted-200 p-5 dark:border-muted-800">
          <div className="flex items-center border-b border-muted-200 pb-4 dark:border-muted-800">
            <div className="relative font-sans">
              <span className="block text-xs font-normal text-muted-800 dark:text-muted-100">
                Sent by
              </span>
              <span className="block text-sm text-muted-400">
                {sender.email}
              </span>
            </div>
            <div className="ms-auto flex items-center">
              <button className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-muted-400 transition-all duration-300 hover:border-muted-200 hover:text-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:border-muted-800 dark:hover:shadow-muted-800/20">
                <Icon icon="ph:tag-duotone" />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-muted-400 transition-all duration-300 hover:border-muted-200 hover:text-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:border-muted-800 dark:hover:shadow-muted-800/20">
                <Icon icon="ph:chat-circle-duotone" />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-muted-400 transition-all duration-300 hover:border-muted-200 hover:text-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:border-muted-800 dark:hover:shadow-muted-800/20">
                <Icon icon="ph-trash-duotone" />
              </button>
            </div>
          </div>
          <div className="mb-1.5 flex flex-col gap-4 px-16 pb-8 pt-10 [&_a]:text-primary-500 hover:[&_a]:text-[rgb(54,54,54)] [&_p]:text-muted-500 dark:[&_p]:text-muted-400 [&_ul]:ms-8 [&_ul]:flex [&_ul]:list-outside [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1 [&_ul]:text-muted-500 dark:[&_ul]:text-muted-400">
            {children}
          </div>
          {sender.attachments.length > 0 && (
            <div className="flex flex-col px-16 pb-8 lg:flex-row lg:flex-wrap lg:items-center">
              {sender.attachments.map((attachment, id) => (
                <Attachment key={id} title={attachment} />
              ))}
            </div>
          )}
        </div>
        <ReplyBox />
      </div>
    </div>
  );
};

export default MessageWrapper;
