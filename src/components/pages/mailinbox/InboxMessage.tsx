import React, { type FC, useEffect, useRef } from 'react';
import { useMailboxContext } from '@/context/MailboxContext';

import Checkbox from '@/components/elements/form/checkbox/Checkbox';
import type { MailboxMessage } from '@/types';

const InboxMessage: FC<{ msg: MailboxMessage }> = ({ msg }) => {
  const {
    setActiveMessage,
    activeMessage,
    setIsLoading,
    setIsMobileMessageActive,
  } = useMailboxContext();
  const messageId = `message-${msg.id}`;
  const isSelected = activeMessage === messageId;

  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  function setActive() {
    setIsMobileMessageActive(false);
    setActiveMessage('');
    setIsLoading(true);
    timeoutRef.current = setTimeout(() => {
      setIsLoading(false);
      setActiveMessage(messageId);
      setIsMobileMessageActive(true);
    }, 1000);
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      onClick={() => setActive()}
      className={`${messageId} flex cursor-pointer items-stretch gap-2 border-b border-muted-200 p-5 dark:border-muted-800 ${
        isSelected ? 'is-selected' : ''
      }`}
    >
      <div className="relative">
        <Checkbox color="primary" label="" />
      </div>
      <div className="pointer-events-none font-sans">
        <span className="block font-sans text-base font-normal text-muted-800 dark:text-muted-100">
          {msg.name}
        </span>
        <span className="mb-1 block max-w-[280px] overflow-hidden text-ellipsis whitespace-nowrap text-sm text-muted-400">
          {msg.content}
        </span>
        <span className="block text-xs text-muted-400">{msg.date}</span>
      </div>
    </div>
  );
};

export default InboxMessage;
