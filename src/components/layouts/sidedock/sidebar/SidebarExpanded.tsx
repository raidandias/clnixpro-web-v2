import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { useDashboardContext } from '@/context/DashboardContext';

import LogoText from '@/components/vector/LogoText';
import MenuItem from './MenuItem';
import {
  styles as avatarStyles,
  sizes as avatarSizes,
} from '@/components/elements/base/avatar/Avatar';

const SidebarExpanded = () => {
  const {
    sidebarOpened,
    isSidebarOpenedMobile,
    setIsSidebarOpenedMobile,
    setSidebarOpened,
  } = useDashboardContext();
  return (
    <div
      className={`fixed start-0 top-0 z-[92] h-full w-[320px] border-r border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 ${
        sidebarOpened ? 'lg:translate-x-0' : 'is-inactive lg:-translate-x-full '
      }
      
      ${isSidebarOpenedMobile ? 'translate-x-0' : '-translate-x-full '}
      `}
    >
      <div className="relative flex h-[60px] w-full items-center justify-between px-5">
        <div className="flex">
          <Link href="/" className="block">
            <LogoText
              className={`max-w-[110px] text-muted-900 dark:text-white ${
                sidebarOpened ? '' : 'lg:hidden'
              }`}
            />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpened(false)}
          className="relative hidden h-[1em] w-[1em] cursor-pointer touch-manipulation select-none border-0 bg-transparent text-2xl outline-none before:absolute before:start-[0.125em] before:top-1/2 before:-mt-[.225em] before:hidden before:h-[.05em] before:w-[.35em] before:bg-muted-400 before:content-[''] after:absolute after:start-[0.125em] after:top-1/2 after:mt-[.225em]  after:hidden after:h-[.05em] after:w-[.35em] after:bg-muted-400 after:content-[''] lg:inline-block"
        >
          <span className="absolute start-[0.125em] top-1/2 mt-[.025em] h-[.05em] w-[.75em] bg-muted-400 transition-all duration-[250ms] ease-in before:absolute before:end-0 before:top-0 before:h-[.05em] before:w-[.75em] before:-translate-y-[.25em] before:bg-muted-400 before:content-['']   after:absolute after:end-0 after:top-0 after:h-[.05em] after:w-[.75em] after:translate-y-[.25em] after:bg-muted-400 after:content-['']"></span>
        </button>
        <button
          type="button"
          onClick={() => setIsSidebarOpenedMobile(!isSidebarOpenedMobile)}
          className="relative block h-[1em] w-[1em] cursor-pointer touch-manipulation select-none border-0 bg-transparent text-2xl outline-none before:hidden after:hidden lg:hidden"
        >
          <span className="absolute start-[0.125em] top-1/2 mt-[.025em] h-[.05em] w-[.75em] -rotate-180   bg-muted-400   transition-all duration-[250ms] ease-in before:absolute before:end-[.02em] before:top-0 before:h-[.05em] before:w-[.375em] before:translate-y-[.17em] before:-rotate-45 before:bg-muted-400 before:content-[''] after:absolute after:end-[.02em] after:top-0 after:h-[.05em] after:w-[.375em] after:-translate-y-[.17em] after:rotate-45 after:bg-muted-400 after:content-['']"></span>
        </button>
      </div>
      <div className="w-full">
        <div className="relative flex min-h-[160px] items-center justify-center">
          <div className="text-center">
            <div
              className={`${avatarStyles['lg']} relative mx-auto mb-2 rounded-full`}
            >
              <Image
                height={avatarSizes['lg']}
                width={avatarSizes['lg']}
                src="/img/avatars/3.svg"
                className="block w-full rounded-full"
                alt=""
              />
              <span className="badge absolute bottom-0 end-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-success-500 dark:border-muted-950">
                <Icon icon="lucide:check" className="h-2.5 w-2.5 text-white" />
              </span>
            </div>
            <h3 className="font-sans text-base font-medium tracking-wide text-muted-800 dark:text-muted-100">
              Clark Smith
            </h3>
            <p className="text-xs text-muted-400">Project Manager</p>
          </div>
        </div>
      </div>
      <div className="has-slimscroll slimscroll relative h-[calc(100%-220px)] w-full overflow-y-auto">
        <MenuItem
          title="Dashboard"
          icon="ph:gauge-duotone"
          href="/dashboard-accounting"
        />
        <MenuItem
          title="Projects"
          icon="ph:stack-duotone"
          href="/content-project-list"
        />
        <MenuItem
          title="Deals"
          icon="ph:suitcase-duotone"
          href="/content-crm-segments"
        />
        <MenuItem
          title="Invoices"
          icon="ph:note-duotone"
          href="/content-invoices-list"
        />
        <MenuItem
          title="Bills"
          icon="ph:receipt-duotone"
          href="/content-bills-list"
        />
        <MenuItem
          title="Contacts"
          icon="ph:users-duotone"
          href="/content-contact-list"
        />
        <MenuItem
          title="Forum"
          icon="ph:chat-circle-duotone"
          href="/content-forum-index"
        />
        <MenuItem
          title="Messages"
          icon="ph:envelope-duotone"
          href="/content-inbox"
        />
        <MenuItem
          title="Settings"
          icon="ph:gear-six-duotone"
          href="/content-settings"
        />
        <MenuItem
          title="Documentation"
          icon="ph:sticker-duotone"
          href="/documentation"
        />
      </div>
    </div>
  );
};

export default SidebarExpanded;
