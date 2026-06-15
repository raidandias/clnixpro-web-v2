import React from 'react';
import Link from 'next/link';
import { useDashboardContext } from '@/context/DashboardContext';
import CompressedItem from './CompressedItem';
import Logo from '@/components/vector/Logo';

const SidebarCollapsed = () => {
  const {
    sidebarOpened,
    isSidebarOpenedMobile,
    setIsSidebarOpenedMobile,
    setSidebarOpened,
  } = useDashboardContext();
  return (
    <div
      className={`fixed start-0 top-0 z-[91] h-full w-20 border-e border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950  ${
        !sidebarOpened
          ? '-translate-x-full lg:translate-x-0'
          : '-translate-x-full lg:-translate-x-full'
      } 
      `}
    >
      <div className="relative flex h-[60px] w-full items-center justify-center border-b border-muted-200 dark:border-muted-800">
        <Link href="/" className="flex h-8 w-8 items-center justify-center">
          <Logo className={`h-7 w-7 text-primary-500 dark:text-white`} />
        </Link>
      </div>
      <div className="relative flex h-[60px] w-full items-center justify-center border-b border-muted-200 dark:border-muted-800">
        <button
          type="button"
          onClick={() => setSidebarOpened(true)}
          className="relative inline-block h-[1em] w-[1em] cursor-pointer touch-manipulation select-none border-0 bg-transparent text-2xl outline-none before:absolute before:start-[0.125em] before:top-1/2 before:-mt-[.225em] before:hidden before:h-[.05em] before:w-[.35em] before:bg-muted-400 before:content-[''] after:absolute after:start-[0.125em] after:top-1/2  after:mt-[.225em] after:hidden after:h-[.05em] after:w-[.35em] after:bg-muted-400 after:content-[''] md:block"
        >
          <span className="absolute start-[0.125em] top-1/2 mt-[.025em] h-[.05em] w-[.75em] bg-muted-400 transition-all duration-[250ms] ease-in before:absolute before:end-0 before:top-0 before:h-[.05em] before:w-[.75em] before:-translate-y-[.25em] before:bg-muted-400 before:content-[''] after:absolute after:end-0 after:top-0 after:h-[.05em] after:w-[.75em] after:translate-y-[.25em] after:bg-muted-400 after:content-['']"></span>
        </button>
      </div>
      <div>
        <CompressedItem icon="ph:gauge-duotone" href="/dashboard-accounting" />
        <CompressedItem icon="ph:stack-duotone" href="/content-project-list" />
        <CompressedItem
          icon="ph:suitcase-duotone"
          href="/content-crm-segments"
        />
        <CompressedItem icon="ph:note-duotone" href="/content-invoices-list" />
        <CompressedItem icon="ph:receipt-duotone" href="/content-bills-list" />
        <CompressedItem icon="ph:users-duotone" href="/content-contact-list" />
        <CompressedItem
          icon="ph:chat-circle-duotone"
          href="/content-forum-index"
        />
        <CompressedItem icon="ph:envelope-duotone" href="/content-inbox" />
        <CompressedItem icon="ph:gear-six-duotone" href="/content-settings" />
        <CompressedItem icon="ph:sticker-duotone" href="/documentation" />
      </div>
    </div>
  );
};

export default SidebarCollapsed;
