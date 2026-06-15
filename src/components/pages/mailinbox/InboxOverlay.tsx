import React from 'react';
import { useMailboxContext } from '@/context/MailboxContext';

const InboxOverlay = () => {
  const { isLoading } = useMailboxContext();
  return (
    <div
      className={`absolute start-0 top-0 flex h-full w-full items-center justify-center transition-opacity duration-[400ms] lg:start-[53%] lg:w-[47%] ltablet:end-0 ltablet:start-auto ltablet:w-[68%]  ${
        isLoading ? 'z-[1] opacity-100' : '-z-[1] opacity-0'
      }`}
    >
      <div className="relative h-[60px] w-[60px] after:absolute after:start-0 after:top-0 after:z-[4] after:block after:h-full after:w-full after:animate-[spinAround_500ms_infinite_linear] after:rounded-full after:border-2 after:border-[rgb(219,219,219)] after:border-e-transparent after:border-t-transparent after:content-['']"></div>
    </div>
  );
};

export default InboxOverlay;
