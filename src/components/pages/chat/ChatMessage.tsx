import React, { type FC } from 'react';
import Image from 'next/image';

import Avatar from '@/components/elements/base/avatar/Avatar';

interface Reply {
  time: string;
  type: 'text' | 'separator';
  content?: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar: string | undefined;
  };
  reactions?: {
    emoji: string;
    count: number;
  }[];
}

interface ChatMessageProps {
  time: string;
  type: 'text' | 'separator';
  content?: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar: string | undefined;
  };
  reactions?: {
    emoji: string;
    count: number;
  }[];
  replies?: Reply[];
  clamp?: 1 | 2 | 3;
  onThreadButtonClick?: () => void;
}

const ChatMessage: FC<ChatMessageProps> = ({
  time,
  type,
  content,
  user,
  reactions,
  replies,
  clamp,
  onThreadButtonClick,
}) => {
  return (
    <div>
      {type === 'text' ? (
        <div className="flex max-w-3xl px-4 py-3">
          <Avatar
            size="xs"
            shape="straight"
            mask="blob"
            src={user?.avatar}
            text={user?.firstName.slice(0, 1).toUpperCase()}
            color="primary"
          />
          <div className="ms-2">
            <div className="-mt-1">
              <span className="text-sm font-semibold text-muted-800 dark:text-muted-100">
                {user?.firstName}
              </span>
              <span className="ms-1 text-xs text-muted-400">{time}</span>
            </div>
            <p
              className={`text-sm text-muted-800 dark:text-muted-100 dark:opacity-80 
              ${clamp === 1 ? 'line-clamp-1' : ''}
              ${clamp === 2 ? 'line-clamp-2' : ''}
              ${clamp === 3 ? 'line-clamp-3' : ''}
            `}
            >
              {content}
            </p>
            <div className="mt-1 flex space-x-2">
              {reactions?.map((reaction, index) => (
                <button
                  key={index}
                  className="flex h-5 items-center rounded-full bg-muted-200 pe-2 ps-1 text-xs text-muted-600 transition-colors duration-300 hover:bg-muted-300 dark:bg-muted-800 dark:text-muted-300 dark:hover:bg-muted-700"
                >
                  <span>{reaction.emoji}</span>
                  <span className="ms-1 font-medium">{reaction.count}</span>
                </button>
              ))}
            </div>
            {replies !== undefined && replies?.length > 0 ? (
              <div className="mt-2 flex items-center">
                <div className="flex gap-2">
                  {replies
                    ?.slice(0, 2)
                    .map((reply, index) => (
                      <Avatar
                        key={index}
                        size="xxxs"
                        shape="straight"
                        mask="blob"
                        src={reply.user?.avatar}
                        text={reply.user?.firstName.slice(0, 1).toUpperCase()}
                        color="primary"
                      />
                    ))}
                </div>
                <button
                  type="button"
                  className="ms-1 text-xs font-medium text-primary-600"
                  onClick={() => {
                    onThreadButtonClick?.();
                  }}
                >
                  {replies.length} replies
                </button>
                <span className="ms-1 text-xs text-muted-600 dark:text-muted-400">
                  Last reply at {replies[replies.length - 1].time}
                </span>
              </div>
            ) : (
              ''
            )}
          </div>
        </div>
      ) : (
        ''
      )}
      {type === 'separator' ? (
        <div className="mt-2 flex flex-col items-center">
          <hr className="w-full border border-muted-200 dark:border-muted-800" />
          <span className="mx-auto -mt-3 flex h-6 items-center justify-center rounded-full border border-muted-200 bg-white px-3 text-xs font-semibold text-muted-800 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-100">
            {time}
          </span>
        </div>
      ) : (
        ''
      )}
    </div>
  );
};

export default ChatMessage;
