import React, { useState } from 'react';
import Link from 'next/link';

import LogoText from '@/components/vector/LogoText';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';

import LandingNavigationSearch from './LandingNavigationSearch';

const LandingNavigation = () => {
  const [mobile, setMobile] = useState(false);

  const handleMobile = () => {
    setMobile((state) => !state);
  };

  return (
    <div className="group/nav fixed inset-x-0 top-0 z-50 w-full border-b group-[&.scrolled]/landing:border-muted-200 group-[&:not(.scrolled)]/landing:border-transparent group-[&.scrolled]/landing:bg-white/95 motion-safe:transition-all motion-safe:duration-200 group-[&.scrolled]/landing:motion-safe:shadow-xl group-[&.scrolled]/landing:motion-safe:shadow-muted-300/30 group-[&.scrolled]/landing:dark:border-muted-800 group-[&.scrolled]/landing:dark:bg-muted-950/95 group-[&.scrolled]/landing:motion-safe:dark:shadow-muted-800/20">
      <div className="mx-auto flex w-full max-w-7xl items-center px-4 py-3">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="ms-2 inline-flex"
            aria-label="Go to Xpulse homepage"
          >
            <LogoText className="text-muted-900 group-[&.scrolled]/landing:h-7 group-[&:not(.scrolled)]/landing:h-8 motion-safe:transition-all motion-safe:duration-200 dark:text-white" />
          </Link>
          <div className="ms-4 hidden ptablet:block">
            <LandingNavigationSearch orientation="start" />
          </div>
        </div>
        <div
          className={`fixed inset-x-0 top-10 z-10 mx-auto w-full items-center bg-white dark:bg-muted-950 lg:static lg:mx-0 lg:ms-6 lg:flex lg:w-auto lg:flex-row lg:!bg-transparent ltablet:static ltablet:mx-0 ltablet:flex ltablet:w-auto ltablet:flex-row ltablet:!bg-transparent ${
            mobile
              ? 'flex flex-col space-y-4 rounded-xl p-6 shadow-xl shadow-muted-300/30 group-[&.scrolled]/landing:mt-2 group-[&:not(.scrolled)]/landing:mt-4 motion-safe:transition-all motion-safe:duration-200 dark:shadow-muted-900/20 group-[&.scrolled]/landing:lg:mt-0 group-[&:not(.scrolled)]/landing:lg:mt-0 group-[&.scrolled]/landing:ltablet:mt-0 group-[&:not(.scrolled)]/landing:ltablet:mt-0'
              : 'hidden'
          }`}
        >
          <div className="ptablet:hidden">
            <LandingNavigationSearch orientation="start" />
          </div>
          <Link
            href="/demos"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm text-muted-500 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-700 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
          >
            Prebuilt pages
          </Link>
          <Link
            href="/documentation"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm text-muted-500 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-700 dark:text-muted-400 dark:hover:bg-muted-900 dark:hover:text-muted-100"
          >
            Documentation
          </Link>
          <ButtonLink
            href="#"
            color="primary"
            variant="solid"
            className="w-full lg:hidden ltablet:hidden"
          >
            Buy Now
          </ButtonLink>
        </div>
        <div className="ms-auto flex items-center justify-end gap-4">
          <ThemeSwitcher />
          <ButtonLink
            href="#"
            color="primary"
            variant="solid"
            className="hidden w-28 lg:flex ltablet:flex"
          >
            Buy Now
          </ButtonLink>
          <button
            type="button"
            className="flex items-center justify-center lg:hidden ltablet:hidden"
            onClick={handleMobile}
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 bg-primary-600 motion-safe:transition-all motion-safe:duration-300 ${
                  mobile ? 'w-2' : 'w-6'
                }`}
              ></span>
              <span
                className={`block h-0.5 bg-primary-600 motion-safe:transition-all motion-safe:duration-300 ${
                  mobile ? 'w-6' : 'w-6'
                }`}
              ></span>
              <span
                className={`block h-0.5 bg-primary-600 motion-safe:transition-all motion-safe:duration-300 ${
                  mobile ? 'w-4' : 'w-6'
                }`}
              ></span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingNavigation;
