import React from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';

const LandingHeader = () => {
  return (
    <div className="relative flex min-h-screen flex-col-reverse bg-white py-16 dark:bg-muted-950 lg:flex-col lg:pb-0 lg:pt-0">
      <div className="inset-y-0 end-0 top-0 z-0 mx-auto w-full max-w-xl px-4 md:px-0 lg:absolute lg:mx-0 lg:mb-0 lg:w-7/12 lg:max-w-full lg:pe-0 xl:px-0">
        <svg
          className="absolute start-0 hidden h-full -translate-x-1/2 transform text-white dark:text-muted-950 lg:block"
          viewBox="0 0 100 100"
          fill="currentColor"
          preserveAspectRatio="none slice"
        >
          <path d="M50 0H100L50 100H0L50 0Z" />
        </svg>
        <Image
          className="block h-56 w-full rounded-2xl object-cover dark:hidden md:h-96 md:rounded-3xl lg:h-full lg:rounded-none lg:object-top"
          src="/img/apps/widgets-hero.png"
          alt=""
          width={1920}
          height={1080}
          priority
        />
        <Image
          className="hidden h-56 w-full rounded-2xl object-cover dark:block md:h-96 md:rounded-3xl lg:h-full lg:rounded-none lg:object-top"
          src="/img/apps/widgets-hero-dark.png"
          alt=""
          width={1920}
          height={1080}
          priority
        />
      </div>
      <div className="relative mx-auto flex w-full max-w-xl flex-col items-start px-4 md:px-0 lg:min-h-screen lg:max-w-screen-xl lg:px-8">
        <div className="mb-16 mt-16 text-center md:mt-0 lg:my-auto lg:max-w-lg lg:pe-5 lg:text-start ltablet:mt-16">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Next.js UI Kit
          </p>
          <h2 className="mb-5 font-sans text-4xl font-normal tracking-tight text-muted-800 dark:text-muted-100 sm:text-5xl sm:leading-none">
            Build beautiful
            <br className="hidden md:block" /> apps with{' '}
            <span className="text-deep-purple-accent-400 inline-block">
              Xpulse
            </span>
          </h2>
          <p className="mb-5 pe-5 text-base leading-tight text-muted-600 dark:text-muted-400 md:text-lg">
            Xpulse is a multipurpose Next.js dashboard and webapp UI kit build
            with Next.js, Typescript and Tailwind CSS. Start building your new
            app with Xpulse!
          </p>
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <ButtonLink
              href="/"
              shape="curved"
              color="primary"
              size="lg"
              className="w-full font-medium md:w-36"
            >
              Buy Xpulse
            </ButtonLink>
            <ButtonLink
              href="/demos"
              size="lg"
              shape="curved"
              className="w-full font-medium md:w-36"
            >
              Prebuilt Pages
            </ButtonLink>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
            <Tooltip content="Next.js" position="top">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-muted-300 bg-white grayscale dark:border-muted-800 dark:bg-muted-900">
                <div className="flex h-10 w-10 items-center justify-center  rounded-full bg-muted-100 dark:bg-muted-800">
                  <Icon icon="logos:nextjs-icon" className="h-8 w-8" />
                </div>
              </div>
            </Tooltip>
            <Tooltip content="React" position="top">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-muted-300 bg-white grayscale dark:border-muted-800 dark:bg-muted-900">
                <div className="flex h-10 w-10 items-center justify-center  rounded-full bg-muted-700 dark:bg-muted-800">
                  <Icon icon="logos:react" className="h-6 w-6" />
                </div>
              </div>
            </Tooltip>
            <Tooltip content="Typescript" position="top">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-muted-300 bg-white grayscale dark:border-muted-800 dark:bg-muted-900">
                <div className="flex h-10 w-10 items-center justify-center  rounded-full bg-muted-100 dark:bg-muted-800">
                  <Icon
                    icon="logos:typescript-icon-round"
                    className="h-8 w-8"
                  />
                </div>
              </div>
            </Tooltip>
            <Tooltip content="Tailwind CSS" position="top">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-muted-300 bg-white grayscale dark:border-muted-800 dark:bg-muted-900">
                <div className="flex h-10 w-10 items-center justify-center  rounded-full bg-muted-100 dark:bg-muted-800">
                  <Icon icon="logos:tailwindcss-icon" className="h-6 w-6" />
                </div>
              </div>
            </Tooltip>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingHeader;
