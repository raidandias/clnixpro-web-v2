import React from 'react';
import Link from 'next/link';
import LogoText from '@/components/vector/LogoText';
import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';

const MinimalHeader = () => {
  return (
    <div className="absolute start-0 top-0 z-30 w-full px-3">
      <div className="mx-auto lg:max-w-[1152px]">
        <div className="flex min-h-[4.5rem] items-center justify-between">
          <div className="flex items-center">
            <Link href="/">
              <LogoText className="h-12 text-muted-900 dark:text-white md:h-12" />
            </Link>
          </div>
          <div className="flex items-center justify-end">
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MinimalHeader;
