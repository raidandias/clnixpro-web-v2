import React, { type FC } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Icon, type IconifyIcon } from '@iconify/react';
import { useDashboardContext } from '@/context/DashboardContext';

interface MenuItemSingleProps {
  href: string;
  title: string;
  icon: string | IconifyIcon;
}

const MenuItemSingle: FC<MenuItemSingleProps> = ({ href, title, icon }) => {
  const { setIsSidebarOpenedMobile, setSidebarOpened } = useDashboardContext();

  const router = useRouter();

  const isActive = router.pathname === href;

  return (
    <li>
      <Link
        onClick={() => {
          setIsSidebarOpenedMobile(false);
          setSidebarOpened(false);
        }}
        className={`group/single-item flex min-h-[55px] w-full items-center transition-colors duration-200`}
        href={href}
      >
        <Icon
          icon={icon}
          className={`me-3 block h-5 w-5 transition-colors duration-300 ${
            isActive
              ? 'text-primary-500'
              : 'text-muted-500 group-hover/single-item:text-muted-600 dark:text-muted-400 dark:group-hover/single-item:text-muted-300'
          }`}
        />
        <span
          className={`text-sm transition-colors duration-300 ${
            isActive
              ? 'text-primary-500'
              : 'text-muted-500 group-hover/single-item:text-muted-600 dark:text-muted-400 dark:group-hover/single-item:text-muted-300'
          }`}
        >
          {title}
        </span>
      </Link>
    </li>
  );
};

export default MenuItemSingle;
