import React, { type FC, useRef } from 'react';
import { Icon, type IconifyIcon } from '@iconify/react';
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
  const isActive = activeSidebarMenu === menu;

  const subMenuRef = useRef<HTMLUListElement>(null);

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
        className="group/menu-item flex h-[50px] w-full items-center"
        onClick={menuToggle}
      >
        <span className="me-2.5 flex h-5 w-5 min-w-[20px] items-center rounded-sm">
          <Icon
            icon={icon}
            className={`block h-5 w-5 transition-colors duration-300 ${
              isActive
                ? 'text-primary-500'
                : 'text-muted-500 group-hover/menu-item:text-muted-600 dark:text-muted-400 dark:group-hover/menu-item:text-muted-300'
            }`}
          />
        </span>
        <span
          className={`line-clamp-1 grow overflow-hidden whitespace-nowrap text-start text-sm transition-colors duration-300 ${
            isActive
              ? 'text-muted-800 dark:text-white'
              : 'text-muted-500 group-hover/menu-item:text-muted-600 dark:text-muted-400 dark:group-hover/menu-item:text-muted-300'
          }`}
        >
          {title}
        </span>

        <span className="me-2 ms-auto flex h-5 w-5 shrink-0 items-center justify-end rounded-sm">
          <Icon
            icon="lucide:chevron-down"
            className={`block h-5 w-5 text-muted-400 transition-transform duration-300 ${
              isActive ? 'rotate-180' : ''
            }  `}
          />
        </span>
      </button>

      <ul
        className={`sub-menu overflow-hidden transition-all duration-300 ease-in-out ${
          isActive ? 'active' : ''
        }`}
        ref={subMenuRef}
        style={{
          maxHeight: isActive ? subMenuRef.current?.scrollHeight + 'px' : '0px',
        }}
      >
        {children}
      </ul>
    </li>
  );
};

export default MenuItem;
