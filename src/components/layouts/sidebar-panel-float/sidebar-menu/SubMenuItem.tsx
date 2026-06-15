import { useDashboardContext } from '@/context/DashboardContext';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { type FC } from 'react';

interface SubMenuItemProps {
  href: string;
  title: string;
}

const SubMenuItem: FC<SubMenuItemProps> = ({ href, title }) => {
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
        className={`relative me-5 ms-3 flex min-h-[34px] items-center border-r-[3px] border-muted-200/80 text-sm transition-colors duration-200 dark:border-muted-800/80 ${
          isActive
            ? "text-primary-500 after:absolute after:end-[-3px] after:top-0 after:h-full after:w-1 after:rounded-xl after:bg-primary-500 after:content-['']"
            : 'text-muted-400 hover:text-muted-500 dark:text-muted-500 dark:hover:text-muted-300'
        }`}
        href={href}
      >
        {title}
      </Link>
    </li>
  );
};

export default SubMenuItem;
