import React, { type FC } from 'react';
import { useRouter } from 'next/router';
import { Icon, type IconifyIcon } from '@iconify/react';
import Link from 'next/link';

interface CompressedItemProps {
  href: string;
  icon: string | IconifyIcon;
}

const CompressedItem: FC<CompressedItemProps> = ({ href, icon }) => {
  const router = useRouter();

  const isActive = router.pathname === href;
  return (
    <Link
      href={href}
      className={`group/item relative flex h-[60px] w-full items-center justify-center after:absolute after:end-0 after:top-0 after:h-full after:w-0.5 after:rounded after:transition-all after:duration-300 ${
        isActive ? 'after:bg-primary-500 ' : 'bg-transparent'
      }`}
    >
      <Icon
        icon={icon}
        className={`h-6 w-6 ${
          isActive
            ? 'text-primary-500'
            : 'text-muted-400 group-hover/item:text-muted-500'
        }`}
      />
    </Link>
  );
};

export default CompressedItem;
