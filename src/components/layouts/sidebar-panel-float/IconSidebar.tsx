import React from 'react';
import { useDashboardContext } from '@/context/DashboardContext';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/components/vector/Logo';
import SidebarIcon from '@/components/layouts/SidebarIcon';
import {
  ACCOUNTING,
  BUSINESS,
  DASHBOARD,
  MISC,
  DOCUMENTATION,
} from '@/data/constants/icon-sidabar';

const IconSidebar = () => {
  const { isSidebarOpenedMobile, sidebarOpened, isProfileOpen } =
    useDashboardContext();

  return (
    <nav
      className={`fixed start-0 top-0 z-[39] w-20 overflow-visible border border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 lg:translate-x-0 ${
        isSidebarOpenedMobile ? 'translate-x-0' : '-translate-x-full'
      } ${
        sidebarOpened
          ? ' h-full'
          : 'h-full lg:m-3 lg:h-[calc(100%-1.5rem)] lg:rounded-2xl'
      }`}
    >
      <div className="relative h-full">
        <ul className={`${sidebarOpened ? '' : 'my-[7px]'}`}>
          <li className="relative mb-2 flex h-[65px] w-full items-center justify-center">
            <Link
              href="/"
              className="relative flex h-8 w-8 items-center justify-center text-sm no-underline transition-all duration-100 ease-linear"
            >
              <Logo className="mt-[-5px] h-7 w-7 text-primary-500 transition-opacity duration-300 hover:opacity-80" />
            </Link>
          </li>

          <SidebarIcon icon="ph:gauge-duotone" name={DASHBOARD} />

          <SidebarIcon icon="ph:grid-four-duotone" name={ACCOUNTING} />

          <SidebarIcon icon="ph:briefcase-duotone" name={BUSINESS} />

          <SidebarIcon icon="ph:notification-duotone" name={MISC} />

          <SidebarIcon icon="ph:sticker-duotone" name={DOCUMENTATION} />
        </ul>

        <ul className="absolute bottom-0 start-0 my-[7px] w-full">
          <li className="relative flex h-[65px] w-full items-center justify-center">
            <Link href="/content-profile" className="relative z-[4]">
              <Image
                className={`mx-auto h-10 w-10 rounded-full transition-transform duration-300 ${
                  isProfileOpen ? 'scale-0' : ''
                }`}
                src="/img/avatars/3.svg"
                height={350}
                width={350}
                alt="profile"
              />

              <span
                className={`absolute end-[-0.05rem] top-[-0.05rem] h-3 w-3 scale-100 rounded-full border border-white bg-primary-500 transition-transform duration-300 dark:border-muted-950  ${
                  isProfileOpen ? 'scale-0' : ''
                }`}
              ></span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default IconSidebar;
