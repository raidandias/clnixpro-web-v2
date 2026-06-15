import React, { type FC } from 'react';
import { Icon } from '@iconify/react';

import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

import ChatAccountDropdown from '@/components/pages/chat/ChatAccountDropdown';
import ChatMessage from '@/components/pages/chat/ChatMessage';

interface ChatBodyProps {
  messages?: any[];
  onMobileMenuClick?: () => void;
  onThreadClick?: () => void;
}

const ChatBody: FC<ChatBodyProps> = ({
  messages,
  onMobileMenuClick,
  onThreadClick,
}) => {
  return (
    <div className="flex flex-grow flex-col">
      <div className="flex h-16 flex-shrink-0 items-center gap-2 border-b border-muted-300 bg-white px-4 dark:border-muted-800 dark:bg-muted-950">
        <button
          type="button"
          className="mask mask-blob flex h-10 w-10 items-center justify-center bg-muted-50 text-muted-500 dark:bg-muted-800 dark:text-muted-300 lg:hidden ltablet:hidden"
          onClick={() => {
            onMobileMenuClick?.();
          }}
        >
          <Icon icon="lucide:menu" className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-sm font-bold leading-none text-muted-800 dark:text-muted-100">
            #general-conversations
          </h1>
          <span className="hidden text-xs leading-none text-muted-400 md:inline-block">
            A public channel to talk about everything
          </span>
        </div>
        <div className="ms-auto flex items-center gap-2">
          <ThemeSwitcher />
          <ChatAccountDropdown />
        </div>
      </div>
      <div className="slimscroll flex flex-grow flex-col overflow-auto">
        {messages?.map((message, index) => (
          <ChatMessage
            key={index}
            type={message.type}
            time={message.time}
            content={message.content}
            user={message.user}
            reactions={message.reactions}
            replies={message.replies}
            onThreadButtonClick={() => {
              onThreadClick?.();
            }}
          />
        ))}
      </div>
      <div className="h-12 bg-muted-50 px-4 pb-4 dark:bg-muted-900">
        <div className="flex items-center rounded-lg border border-muted-300 bg-white p-1 dark:border-muted-800 dark:bg-muted-950">
          <ToolTip content="Use perks">
            <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-yellow-400 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-yellow-400">
              <Icon icon="ph:lightning-fill" className="h-4 w-4" />
            </button>
          </ToolTip>
          <textarea
            className="ms-1 flex-grow resize-none border-s border-muted-300 bg-transparent px-3 text-sm text-muted-600 focus:outline-none dark:border-muted-800 dark:text-muted-100"
            placeholder="Write a message..."
            rows={1}
          ></textarea>
          <ToolTip content="Mention">
            <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-primary-500">
              <Icon icon="ph:at-duotone" className="h-4 w-4" />
            </button>
          </ToolTip>
          <ToolTip content="Add an emoji">
            <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-primary-500">
              <Icon icon="ph:smiley-duotone" className="h-4 w-4" />
            </button>
          </ToolTip>
          <ToolTip content="Upload a file">
            <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-primary-500">
              <Icon icon="ph:paperclip-duotone" className="h-4 w-4" />
            </button>
          </ToolTip>
          <ToolTip content="Shift + Enter to send">
            <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-primary-500">
              <Icon icon="ph:paper-plane-right-duotone" className="h-4 w-4" />
            </button>
          </ToolTip>
        </div>
      </div>
    </div>
  );
};

export default ChatBody;
