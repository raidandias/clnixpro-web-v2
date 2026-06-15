import React, { type FC, useRef, useState } from 'react';
import { Icon } from '@iconify/react';

interface ChatSidebarDirectMessagesProps {
  conversations?: {
    id: string;
    unread: boolean;
    users: {
      id: string;
      firstName: string;
      lastName: string;
      online: boolean;
    }[];
    messages: {
      user: {
        id: string;
        firstName: string;
        lastName: string;
      };
      message: string;
      unread: boolean;
    }[];
  }[];
}

const ChatSidebarDirectMessages: FC<ChatSidebarDirectMessagesProps> = ({
  conversations,
}) => {
  const [panelOpened, setPanelOpened] = useState(true);

  const channelsContentRef = useRef<HTMLDivElement>(null);
  return (
    <div className="mt-4">
      <div className="group flex h-8 items-center px-3">
        <button
          id="channels_toggle"
          className="flex flex-grow items-center gap-2 text-muted-800 focus:outline-none dark:text-muted-100"
          onClick={() => {
            setPanelOpened(!panelOpened);
          }}
        >
          <Icon
            icon="lucide:chevron-down"
            className={`h-4 w-4 transition-transform duration-300 ${
              panelOpened ? 'rotate-180' : ''
            }`}
          />
          <span className="text-sm font-medium leading-none">
            Direct Messages
          </span>
        </button>
        <button className="ms-auto hidden h-6 w-6 items-center justify-center rounded text-muted-600 transition-colors duration-300 hover:bg-primary-500/10 hover:text-primary-500 group-hover:flex dark:text-muted-400 dark:hover:bg-primary-500/20 dark:hover:text-primary-500">
          <Icon icon="lucide:more-vertical" className="h-4 w-4" />
        </button>
        <button className="ms-1 flex h-6 w-6 items-center justify-center rounded text-muted-600 transition-colors duration-300 hover:bg-primary-500/10 hover:text-primary-500 dark:text-muted-400 dark:hover:bg-primary-500/20 dark:hover:text-primary-500">
          <Icon icon="lucide:plus" className="h-4 w-4" />
        </button>
      </div>
      <div
        id="channels_list"
        className="space-y-1 overflow-hidden px-3 transition-all duration-300 ease-in-out"
        ref={channelsContentRef}
        style={{
          maxHeight: panelOpened
            ? channelsContentRef.current?.scrollHeight + 'px'
            : '0px',
        }}
      >
        {conversations?.map((conversation) => (
          <button
            type="button"
            key={conversation.id}
            className={`ms-4 flex h-8 w-[calc(100%_-_1rem)] items-center rounded-lg pe-3 ps-3 text-sm text-muted-600 transition-colors duration-300 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-500 dark:hover:bg-muted-800 dark:hover:text-muted-100
              ${conversation.unread ? 'font-semibold' : ''}
            `}
          >
            {conversation.users.length === 1 &&
            conversation.users[0].online === true ? (
              <div className="flex w-4 shrink-0 justify-center">
                <span className="h-2 w-2 rounded-full bg-success-500"></span>
              </div>
            ) : (
              ''
            )}
            {conversation.users.length === 1 &&
            conversation.users[0].online === false ? (
              <div className="flex w-4 shrink-0 justify-center">
                <span className="h-2 w-2 rounded-full border-2 border-muted-500"></span>
              </div>
            ) : (
              ''
            )}
            {conversation.users.length > 1 ? (
              <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-primary-500/10 text-primary-500 dark:bg-primary-500/20">
                <span className="text-xs font-medium">
                  {conversation.users.length}
                </span>
              </div>
            ) : (
              ''
            )}
            <span className="ms-2 text-start leading-none">
              {conversation.users.map((user, index) => (
                <span key={user.id}>
                  {conversation.users.length > 1
                    ? user.firstName
                    : user.firstName + ' ' + user.lastName}
                  {index < conversation.users.length - 1 ? ', ' : ''}
                </span>
              ))}
            </span>
            {conversation.messages.filter((message) => message.unread).length >
            0 ? (
              <span className="relative -end-2 ms-auto flex h-5 scale-90 items-center justify-center rounded-full bg-indigo-500 px-2 text-xs font-normal text-white">
                {conversation.messages.filter(
                  (message) => message.unread === true,
                ).length > 0
                  ? conversation.messages.filter(
                      (message) => message.unread === true,
                    ).length
                  : ''}
              </span>
            ) : (
              ''
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatSidebarDirectMessages;
