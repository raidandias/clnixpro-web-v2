import { Icon, type IconifyIcon } from '@iconify/react';
import chevronDown from '@iconify/icons-feather/chevron-down';

import React, { type FC, useRef } from 'react';
import { useMenuContext } from '@/context/MenuContext';

interface MenuItemProps {
  title: string;
  icon: string | IconifyIcon;
  children: React.ReactNode;
}

const MenuItem: FC<MenuItemProps> = ({ title, icon, children }) => {
  const { activeSidebarMenu, setActive } = useMenuContext();

  const menu = `${title.toLocaleLowerCase().replace(/" "/g, '-')}-menu`;
  const isActive = activeSidebarMenu === menu;

  const subMenuRef = useRef<HTMLUListElement>(null);

  return (
    <li className={`${isActive ? 'text-primary-500' : ''}`}>
      <button
        className="flex min-h-[55px] w-full items-center"
        onClick={(e) => {
          e.preventDefault();
          setActive(menu);
        }}
      >
        <Icon
          icon={icon}
          className={`me-3 block h-5 w-5 ${
            isActive ? 'text-primary-500' : 'text-muted-400 dark:text-muted-500'
          }`}
        />
        <span
          className={`text-sm ${
            isActive
              ? 'active text-muted-800 dark:text-muted-100'
              : 'text-muted-500'
          }`}
        >
          {title}
        </span>
        <Icon
          icon={chevronDown}
          className={`me-3 ms-auto block h-5 w-5 text-muted-400 transition-transform duration-300 ${
            isActive ? 'rotate-180' : ''
          }`}
        />
      </button>

      <ul
        ref={subMenuRef}
        style={{
          maxHeight: isActive ? subMenuRef.current?.scrollHeight + 'px' : '0px',
        }}
        className={`overflow-hidden transition-all duration-300 ease-in-out `}
      >
        {children}
      </ul>
    </li>
  );
};

export default MenuItem;
