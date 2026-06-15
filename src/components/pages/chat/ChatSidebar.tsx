import React, { type FC } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Logo from '@/components/vector/Logo';
import Avatar from '@/components/elements/base/avatar/Avatar';

import ChatSidebarChannels from '@/components/pages/chat/ChatSidebarChannels';
import ChatSidebarDirectMessages from '@/components/pages/chat/ChatSidebarDirectMessages';

interface ChatSidebarProps {
  channels?: any[];
  conversations?: any[];
  mobileOpen?: boolean;
  onCloseButtonClick?: () => void;
}

const ChatSidebar: FC<ChatSidebarProps> = ({
  channels,
  conversations,
  mobileOpen = false,
  onCloseButtonClick,
}) => {
  return (
    <div
      className={`fixed start-0 top-0 z-20 flex h-full transition-transform duration-300 lg:static lg:z-0 ltablet:static ltablet:z-0
      ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 ltablet:translate-x-0'}
    `}
    >
      <div className="flex w-16 flex-shrink-0 flex-col items-center border-e border-muted-300 bg-muted-200 py-3 dark:border-muted-800 dark:bg-muted-950">
        <Link
          href="/dashboard-finance"
          className="flex h-10 w-10 items-center justify-center rounded-lg"
        >
          <div className="h-6 text-primary-500">
            <Logo />
          </div>
        </Link>
        <Link className="shadow-outline mt-4" href="#">
          <Avatar
            size="xxs"
            shape="straight"
            mask="blob"
            src="/img/icons/logos/nitro.svg"
          />
        </Link>
        <Link className="shadow-outline mt-4 opacity-50 grayscale" href="#">
          <Avatar
            size="xxs"
            shape="straight"
            mask="blob"
            src="/img/icons/logos/okano.svg"
          />
        </Link>
        <Link className="shadow-outline mt-4 opacity-50 grayscale" href="#">
          <Avatar
            size="xxs"
            shape="straight"
            mask="blob"
            src="/img/icons/logos/slicer.svg"
          />
        </Link>
        <button
          type="button"
          className="mask mask-blob mt-4 flex h-10 w-10 items-center justify-center bg-transparent text-muted-500 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500"
        >
          <Icon icon="lucide:plus" className="h-5 w-5" />
        </button>
      </div>
      <div className="flex w-64 flex-shrink-0 flex-col border-e border-muted-300 bg-muted-100 dark:border-muted-800 dark:bg-muted-950">
        <div className="group relative flex-shrink-0 text-sm focus:outline-none">
          <div className="flex h-16 w-full items-center justify-between border-b border-muted-300 px-4 transition-colors duration-300 dark:border-muted-800">
            <span className="text-lg font-light text-muted-500 dark:text-muted-400">
              Messaging
            </span>
            <button
              className="ms-auto flex h-6 w-6 items-center justify-center rounded text-muted-500 transition-colors duration-300 hover:bg-muted-300 hover:text-muted-800 dark:hover:bg-muted-800 dark:hover:text-muted-100 lg:hidden ltablet:hidden"
              onClick={() => {
                onCloseButtonClick?.();
              }}
            >
              <Icon icon="lucide:x" className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="slimscroll h-0 flex-grow overflow-auto">
          <div className="mt-3 px-3">
            <button
              type="button"
              className="flex h-8 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted-600 transition-colors duration-300 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
            >
              <Icon icon="ph:chat-circle-duotone" className="h-4 w-4" />
              <span className="leading-none">Threads</span>
            </button>
            <button
              type="button"
              className="flex h-8 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted-600 transition-colors duration-300 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
            >
              <Icon icon="ph:chats-circle-duotone" className="h-4 w-4" />
              <span className="leading-none">All DMs</span>
            </button>
            <button
              type="button"
              className="flex h-8 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted-600 transition-colors duration-300 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
            >
              <Icon icon="ph:at-duotone" className="h-4 w-4" />
              <span className="leading-none">Mentions & Reactions</span>
            </button>
            <button
              type="button"
              className="flex h-8 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted-600 transition-colors duration-300 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
            >
              <Icon icon="ph:bookmark-simple-duotone" className="h-4 w-4" />
              <span className="leading-none">Saved Items</span>
            </button>
            <button
              type="button"
              className="flex h-8 w-full items-center gap-2 rounded-lg px-3 text-sm text-muted-600 transition-colors duration-300 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
            >
              <Icon icon="ph:dots-three-outline-duotone" className="h-4 w-4" />
              <span className="leading-none">More</span>
            </button>
          </div>
          <ChatSidebarChannels channels={channels} />
          <ChatSidebarDirectMessages conversations={conversations} />
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
