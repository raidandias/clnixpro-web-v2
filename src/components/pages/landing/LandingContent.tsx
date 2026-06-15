import React from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Button from '@/components/elements/base/button/Button';

const LandingContent = () => {
  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Rock Solid
          </p>
          <h2 className="mx-auto mb-4 font-sans text-3xl font-light leading-normal text-muted-800 dark:text-white">
            Why choose Xpulse
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Xpulse is a modern, clean and fully responsive Next/ Tailwind CSS
            dashboard system. It is built with care and provides a solid
            foundation for your next project, while yielding an exquisite
            developer experience.
          </p>
        </div>
        <div className="mx-auto px-4 py-16 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8 lg:py-20">
          <div className="row-gap-8 grid gap-24 lg:grid-cols-5">
            <div className="grid gap-8 lg:col-span-2">
              <div>
                <p className="mb-2 text-lg font-medium text-muted-800 dark:text-muted-100">
                  User Experience
                </p>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  Xpulse delivers a seamless user experience. From the color
                  schemes to the typography, every aspect has been carefully
                  crafted to make sure it is pleasing to the eye and easy to
                  navigate.
                </p>
              </div>
              <div>
                <p className="mb-2 text-lg font-medium text-muted-800 dark:text-muted-100">
                  Next.js Powered
                </p>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  With Next.js, you get a fast and efficient web development
                  framework that is perfect for building complex applications.
                  Its modular architecture and easy-to-use syntax make it an
                  ideal choice for developers of all skill levels.
                </p>
              </div>
            </div>
            <div className="grid divide-y divide-muted-200 rounded-xl border border-muted-200 bg-white shadow-lg shadow-muted-300/30 dark:divide-muted-800 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/20 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-3">
              <div className="flex flex-col gap-6 p-10">
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Prebuilt Pages
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    78+ <small className="text-base font-normal">demos</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Dashboards
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    10+{' '}
                    <small className="text-base font-normal">dashboards</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    App UI
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    5+{' '}
                    <small className="text-base font-normal">app pages</small>
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-10">
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Components
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    500+{' '}
                    <small className="text-base font-normal">variations</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Documentation
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    40+ <small className="text-base font-normal">pages</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Support
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    48h{' '}
                    <small className="text-base font-normal">
                      ticket reply
                    </small>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="mx-auto mb-3 max-w-md text-center">
            <h3 className="mb-1 font-sans text-xl font-medium leading-normal text-muted-800 dark:text-white">
              Get Xpulse Now
            </h3>
            <p className="mx-auto max-w-[280px] font-sans text-sm text-muted-500 dark:text-muted-500">
              Don&lsquo;t waste time, it&lsquo;s time to start building your
              next project with Xpulse today.
            </p>
          </div>
          <div className="my-2 flex justify-center gap-2">
            <Button color="primary" className="!h-11 w-48">
              <Icon icon="cib:envato" className="h-4 w-4" />
              <span>Purchase Xpulse</span>
            </Button>
          </div>
          <div>
            <p className="text-center font-sans text-sm text-muted-400">
              Made by
              <Link
                className="underline-offset-4 transition-colors duration-200 hover:text-primary-500 hover:underline"
                href="https://cssninja.io"
              >
                cssninja.io
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingContent;
