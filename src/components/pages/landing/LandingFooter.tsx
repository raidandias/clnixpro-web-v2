import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import LogoText from '@/components/vector/LogoText';

const LandingFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-900">
      <Link
        href="https://cssninja.io"
        className="absolute inset-x-0 -top-4 mx-auto flex h-9 w-14 items-center justify-center bg-white dark:bg-muted-900"
      >
        <Image
          className="h-7 w-7"
          src="/img/logo/cssninja-logo-icon.svg"
          alt="Css Ninja logo"
          height={28}
          width={28}
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 py-8 lg:flex-row ltablet:flex-row">
        <Link
          href="/"
          aria-label="Go to Xpulse homepage"
          className="block w-full lg:w-1/5 ltablet:w-1/5"
        >
          <LogoText className="mx-auto h-7 text-muted-900 transition-all duration-200 dark:text-white lg:mx-0 ltablet:mx-0" />
        </Link>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:mt-0 lg:gap-6 ltablet:mt-0 ltablet:gap-6">
          <Link
            href="/demos"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Demo pages
          </Link>

          <Link
            href="/documentation"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Documentation
          </Link>
          <Link
            href="https://docs.cssninja.io/xpulse"
            target="_blank"
            rel="noopener"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            User Guide
          </Link>
          <Link
            href="https://cssninja.io/faq/support"
            target="_blank"
            rel="noopener"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Support
          </Link>
        </div>
        <div className="mt-6 flex w-full items-center justify-center text-sm text-muted-500 dark:text-muted-400 lg:mt-0 lg:w-1/5 lg:justify-end ltablet:mt-0 ltablet:w-1/5 ltablet:justify-end">
          <span>
            ©
            <Link
              href="https://cssninja.io"
              target="_blank"
              rel="noopener"
              className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
            >
              Css Ninja
            </Link>
            2018-{year}.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
