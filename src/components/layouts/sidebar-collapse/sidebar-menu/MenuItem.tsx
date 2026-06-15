import { Icon, type IconifyIcon } from '@iconify/react';
import chevronDown from '@iconify/icons-feather/chevron-down';

import React, { type FC, useRef } from 'react';
import { useMenuContext } from '@/context/MenuContext';
import { useDashboardContext } from '@/context/DashboardContext';

interface MenuItemProps {
  title: string;
  icon: string | IconifyIcon;
  children: React.ReactNode;
}

const MenuItem: FC<MenuItemProps> = ({ title, icon, children }) => {
  const { activeSidebarMenu, setActive } = useMenuContext();
  const { sidebarOpened, setSidebarOpened } = useDashboardContext();

  const menu = `${title.toLocaleLowerCase().replace(/" "/g, '-')}-menu`;
  const isActive = sidebarOpened && activeSidebarMenu === menu;

  const subMenuRef = useRef<HTMLDivElement>(null);

  function menuToggle() {
    if (isActive) {
      setActive('');
    } else {
      setActive(menu);
    }
    setSidebarOpened(true);
  }

  return (
    <li className={`${isActive ? 'active' : ''}`}>
      <button
        className="group/menu-item flex h-[50px] w-full items-center px-5"
        onClick={menuToggle}
      >
        <span className="me-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm">
          <Icon
            icon={icon}
            className={`block h-6 w-6 transition-colors duration-300 ${
              isActive
                ? 'text-white'
                : 'text-white/70 group-hover/menu-item:text-white'
            }`}
          />
        </span>
        <span
          className={`line-clamp-1 flex-grow overflow-hidden whitespace-nowrap text-start text-sm transition-colors duration-300 ${
            isActive
              ? 'text-white'
              : 'text-white/70 group-hover/menu-item:text-white'
          }`}
        >
          {title}
        </span>

        <span className="me-0 ms-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-sm">
          <Icon
            icon={chevronDown}
            className={`block h-5 w-5 text-white/70 transition-transform duration-300 group-hover/menu-item:text-white ${
              isActive ? 'rotate-180' : ''
            } ${sidebarOpened ? 'opacity-100 ' : 'opacity-0'}`}
          />
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        ref={subMenuRef}
        style={{
          maxHeight: isActive ? subMenuRef.current?.scrollHeight + 'px' : '0px',
        }}
      >
        <ul className={`bg-primary-950/60 py-3 ps-5`}>{children}</ul>
      </div>
    </li>
  );
};

export default MenuItem;
