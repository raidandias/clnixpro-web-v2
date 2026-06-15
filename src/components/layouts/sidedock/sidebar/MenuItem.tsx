import React, { type FC } from 'react';
import { useRouter } from 'next/router';
import { Icon, type IconifyIcon } from '@iconify/react';
import Link from 'next/link';

interface MenuItemProps {
  href: string;
  title: string;
  icon: string | IconifyIcon;
}

const MenuItem: FC<MenuItemProps> = ({ href, title, icon }) => {
  const router = useRouter();

  const isActive = router.pathname === href;

  return (
    <Link
      href={href}
      className={`group/item relative flex h-[50px] items-center gap-4 pe-4 ps-[60px] after:absolute after:end-0 after:top-0 after:h-full after:w-0.5 after:rounded after:transition-all after:duration-300 ${
        isActive ? 'after:bg-primary-500' : 'bg-transparent'
      }`}
    >
      <Icon
        icon={icon}
        className={`h-6 w-6 transition-colors duration-300 ${
          isActive
            ? 'text-primary-500'
            : 'text-muted-400 group-hover/item:text-muted-500 dark:group-hover/item:text-muted-100'
        }`}
      />
      <span
        className={`block text-sm font-normal tracking-wide transition-colors duration-300 ${
          isActive
            ? 'text-muted-800 dark:text-muted-100'
            : 'text-muted-400 group-hover/item:text-muted-500 dark:group-hover/item:text-muted-100'
        }`}
      >
        {title}
      </span>
    </Link>
  );
};

export default MenuItem;
