import React, { type FC, useEffect } from 'react';
import { Icon } from '@iconify/react';
import type { IconifyIcon } from '@iconify/react';

import { useDashboardContext } from '@/context/DashboardContext';

interface SidebarIconProps {
  icon: string | IconifyIcon;
  name: string;
}

const SidebarIcon: FC<SidebarIconProps> = ({ icon, name }) => {
  const {
    isSidebarOpenedMobile,
    setActiveSidebar,
    setIsPanelOpened,
    setSidebarOpened,
    sidebarOpened,
    activeSidebar,
    isPanelOpened,
  } = useDashboardContext();

  const openSidebar = (name: string) => {
    if (!sidebarOpened) {
      setSidebarOpened(true);
    }
    setActiveSidebar(name);
    setIsPanelOpened(false);
  };
  useEffect(() => {
    setActiveSidebar(activeSidebar);
  });
  return (
    <li
      className={`side-icon group/side-icon relative flex h-[65px] w-full cursor-pointer items-center justify-center ${
        activeSidebar === name ? 'is-active' : ''
      }`}
      onClick={() => openSidebar(name)}
    >
      <div
        className={`side-icon-inner  mask mask-blob flex h-[44px] w-[44px] items-center justify-center transition-colors duration-300 
          ${
            activeSidebar === name
              ? 'bg-primary-500/10 dark:bg-primary-500/20'
              : ''
          }
        `}
      >
        <Icon
          icon={icon}
          className={`relative text-2xl text-muted-400 transition-colors duration-300 ${
            activeSidebar === name
              ? 'text-primary-500'
              : 'group-hover/side-icon:text-muted-500 '
          }`}
        />
      </div>
    </li>
  );
};

export default SidebarIcon;
