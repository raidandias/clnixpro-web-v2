import React from 'react';
import Image from 'next/image';
import Dropdown from '@/components/elements/base/dropdown/Dropdown';
import { inbox } from '@/data/messages';

const MessagesDropdown = () => {
  return (
    <Dropdown
      title="Messages"
      orientation="end"
      toggleIcon="ph:chat-circle-duotone"
      toggleClassNames="text-muted-400 hover:text-primary-500 hover:bg-primary-500/10 dark:hover:bg-primary-500/20 transition-colors duration-300"
    >
      <div className="p-2">
        {inbox.map((msg, index) => (
          <div
            key={index}
            className={`flex cursor-pointer gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900 ${
              msg.read ? 'opacity-60' : 'opacity-100'
            }`}
          >
            {msg.avatar ? (
              <Image
                className="avatar mask mask-blob block h-9 w-9 min-w-[36px]"
                src={msg.avatar}
                height={36}
                width={36}
                alt=""
              />
            ) : (
              <div className="mask mask-blob flex h-9 w-9 min-w-[36px] items-center justify-center bg-primary-500/20 text-xs font-bold text-primary-500">
                <span>{msg.sender.charAt(0)}</span>
              </div>
            )}

            <div>
              <p className="text-[.8rem] leading-[1.2] text-muted-500">
                {msg.message}
              </p>
              <small className="text-[.8rem] text-muted-400">
                {msg.received_at}
              </small>
            </div>
          </div>
        ))}
      </div>
    </Dropdown>
  );
};

export default MessagesDropdown;
