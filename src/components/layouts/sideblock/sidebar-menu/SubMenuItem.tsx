import React, { type FC } from 'react';
import { useRouter } from 'next/router';
import { useDashboardContext } from '@/context/DashboardContext';
import Link from 'next/link';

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
        className={`relative me-4 ms-6 flex min-h-[34px] items-center border-r-[3px] border-muted-100 text-sm dark:border-muted-800 ${
          isActive
            ? "text-primary-500 after:absolute after:-end-[3px] after:top-0 after:h-full after:w-1 after:rounded-full after:bg-primary-500 after:content-['']"
            : 'text-muted-500 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-300'
        }`}
        href={href}
      >
        {title}
      </Link>
    </li>
  );
};

export default SubMenuItem;
