import React, { type FC } from 'react';
import { Icon } from '@iconify/react';

import ToolTip from '@/components/elements/base/tooltips/Tooltip';

import ChatMessage from '@/components/pages/chat/ChatMessage';

interface ChatPanelProps {
  message?: any;
  open?: boolean;
  onCloseButtonClick?: () => void;
}

const ChatPanel: FC<ChatPanelProps> = ({
  message,
  open = true,
  onCloseButtonClick,
}) => {
  return (
    <div
      className={`fixed end-0 top-0 z-20 flex h-full w-80 max-w-xs shrink-0 flex-col border-l border-muted-300 bg-muted-100 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 lg:static lg:z-0 lg:w-1/4
        ${open ? 'translate-x-0' : 'translate-x-full lg:!w-0'}
    `}
    >
      <div className="flex h-16 shrink-0 items-center border-b border-muted-300 px-4 dark:border-muted-800">
        <div className="">
          <h2 className="text-sm font-semibold leading-none text-muted-800 dark:text-muted-100">
            Thread
          </h2>
          <span className="text-xs leading-none text-muted-400">
            general-conversations
          </span>
        </div>
        <button
          className="ms-auto flex h-6 w-6 items-center justify-center rounded text-muted-500 transition-colors duration-300 hover:bg-muted-300 hover:text-muted-800 dark:hover:bg-muted-800 dark:hover:text-muted-100"
          onClick={() => {
            onCloseButtonClick?.();
          }}
        >
          <Icon icon="lucide:x" className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-grow flex-col overflow-auto">
        <div className="slimscroll h-[calc(100%_-_80px)] overflow-y-auto">
          <div className="border-b border-muted-300 dark:border-muted-800">
            <ChatMessage
              type={message.type}
              time={message.time}
              content={message.content}
              user={message.user}
              clamp={2}
            />
          </div>
          {message.replies?.map((message: any, index: any) => (
            <ChatMessage
              key={index}
              type={message.type}
              time={message.time}
              content={message.content}
              user={message.user}
              reactions={message.reactions}
              replies={message.replies}
            />
          ))}
        </div>
        <div className="mt-auto h-20 bg-muted-100 px-4 pb-3 dark:bg-muted-950">
          <div className="flex flex-col items-center rounded-lg border border-muted-300 bg-white p-1 dark:border-muted-800 dark:bg-muted-900">
            <textarea
              className="w-full resize-none bg-transparent px-3 text-sm text-muted-600 focus:outline-none dark:text-muted-100"
              placeholder="Reply…"
              rows={1}
            ></textarea>
            <div className="mt-2 flex w-full">
              <ToolTip content="Use perks">
                <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-yellow-400 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-yellow-400">
                  <Icon icon="ph:lightning-fill" className="h-4 w-4" />
                </button>
              </ToolTip>
              <div className="ms-auto flex">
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
                <ToolTip content="Shift + Enter to send" position="start">
                  <button className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-primary-500">
                    <Icon
                      icon="ph:paper-plane-right-duotone"
                      className="h-4 w-4"
                    />
                  </button>
                </ToolTip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
