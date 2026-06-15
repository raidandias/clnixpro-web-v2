import React, { type FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';

import { layouts } from '@/data/landing';

const LandingMasterLayouts: FC = () => {
  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Master Layouts
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            6 Master layouts to choose from
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Xpulse ships with 6 master layouts, plus a minimal layout that you
            can use when you want to build your own layout from scratch or some
            specific pages. Choose the right one and start a new app in minutes.
          </p>
        </div>

        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <div className="rounded-xl bg-muted-50 p-4 dark:bg-muted-800/60 md:p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {layouts.map((layout, index) => (
                <Card
                  key={index}
                  color="contrast"
                  shape="curved"
                  className="relative flex flex-col overflow-hidden rounded-xl text-start"
                  v-show="activeLayout === layout.name"
                >
                  <div className="relative overflow-hidden bg-muted-100 dark:bg-muted-900/40">
                    <Image
                      src={layout.img}
                      className="block w-full dark:hidden"
                      alt={layout.title}
                      width={717}
                      height={384}
                      loading="lazy"
                      decoding="async"
                    />
                    <Image
                      src={layout.imgDark}
                      className="hidden w-full dark:block"
                      alt={layout.title}
                      width={717}
                      height={384}
                      loading="lazy"
                      decoding="async"
                    />
                    <Link
                      href="/documentation/master-layouts"
                      className="absolute start-6 top-6 inline-flex items-center gap-1 rounded-full border border-muted-200 bg-white px-5 py-2 text-muted-600 transition-colors duration-300 hover:border-primary-500 hover:text-primary-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 dark:hover:border-primary-500 dark:hover:text-primary-500"
                    >
                      <span className="font-sans text-sm">Learn More</span>
                      <Icon icon="lucide:arrow-right" className="h-3 w-3" />
                    </Link>
                    <div className="absolute -bottom-6 start-0 z-10 h-12 w-full bg-white blur-md dark:hidden"></div>
                    <div className="absolute -end-6 top-0 z-10 h-full w-12 bg-white blur-md dark:hidden"></div>
                  </div>
                  <div className="relative flex grow flex-col px-8 pb-8 pt-4">
                    <div className="mt-auto space-y-2">
                      <h3 className="text-muted-800 dark:text-muted-100">
                        {layout.title}
                      </h3>
                      <p className="text-sm text-muted-500 dark:text-muted-400">
                        {layout.text}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingMasterLayouts;
