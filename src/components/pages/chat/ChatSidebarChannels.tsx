import React, { type FC, useRef, useState } from 'react';
import { Icon } from '@iconify/react';

interface ChatSidebarChannelsProps {
  channels?: {
    id: string;
    name: string;
    description?: string;
    public: boolean;
    unread: boolean;
    selected: boolean;
  }[];
}

const ChatSidebarChannels: FC<ChatSidebarChannelsProps> = ({ channels }) => {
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
          <span className="text-sm font-medium leading-none">Channels</span>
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
        {channels?.map((channel) => (
          <button
            type="button"
            key={channel.id}
            className={`ms-4 flex h-8 w-[calc(100%_-_1rem)] items-center rounded-lg pe-3 ps-3 text-sm transition-colors duration-300
              ${
                channel.selected
                  ? 'bg-primary-500/10 text-primary-500 dark:bg-primary-500/20'
                  : 'text-muted-600 hover:bg-muted-200 hover:text-muted-800 dark:text-muted-500 dark:hover:bg-muted-800 dark:hover:text-muted-100'
              }
              ${channel.unread ? 'font-semibold' : ''}
            `}
          >
            {channel.public ? (
              <svg
                className="h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9.243 3.03a1 1 0 01.727 1.213L9.53 6h2.94l.56-2.243a1 1 0 111.94.486L14.53 6H17a1 1 0 110 2h-2.97l-1 4H15a1 1 0 110 2h-2.47l-.56 2.242a1 1 0 11-1.94-.485L10.47 14H7.53l-.56 2.242a1 1 0 11-1.94-.485L5.47 14H3a1 1 0 110-2h2.97l1-4H5a1 1 0 110-2h2.47l.56-2.243a1 1 0 011.213-.727zM9.03 8l-1 4h2.938l1-4H9.031z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <span className="ms-2 leading-none">
              {channel.name.toLowerCase().split(' ').join('-')}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatSidebarChannels;
