import React, { type FC } from 'react';

import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';

const LandingFeatureGrid: FC = () => {
  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Great Features
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            A complete and solid UI kit
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Xpulse provides a complete set of React components and utilities
            such as buttons, form elements, badges, tabs etc.... Each component
            exposes several props that you can use to customize its look and
            feel.
          </p>
        </div>

        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <div className="rounded-xl bg-muted-100 p-4 dark:bg-muted-800/60 md:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="teenyicons:nextjs-solid"
                    variant="pastel"
                    color="primary"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    Built with Next.js
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    Xpulse is built with the powerful Next.js and is SSR ready.
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="simple-icons:tailwindcss"
                    variant="pastel"
                    color="info"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    Tailwind CSS
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    Xpulse components and layouts are powered by Tailwind CSS.
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="mingcute:layout-left-fill"
                    variant="pastel"
                    color="success"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    80+ prebuilt pages
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    Xpulse ships with many demo pages for supercharged starts.
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="mingcute:layout-grid-fill"
                    variant="pastel"
                    color="warning"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    500+ variations
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    Explore Xpulse top notch React base and form components
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="mingcute:drop-fill"
                    variant="pastel"
                    color="primary"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    Easy theming
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    Change and customize colors in no time to fit your branding
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="mingcute:moon-fill"
                    variant="pastel"
                    color="primary"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    Native dark mode
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    A clean an elegant dark mode for all components and layouts
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="mingcute:translate-2-fill"
                    variant="pastel"
                    color="primary"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    RTL Support
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    RTL is natively supported through components and layouts.
                  </p>
                </div>
              </Card>
              <Card
                color="contrast"
                shape="curved"
                className="group relative overflow-hidden p-6"
              >
                <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                  <IconBox
                    icon="mingcute:book-6-fill"
                    variant="pastel"
                    color="primary"
                    shape="straight"
                    mask="blob"
                    size="sm"
                    className="relative z-[1]"
                  />
                </div>
                <div className="relative z-[1] mt-2 space-y-1">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    Documentation Hub
                  </h3>
                  <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                    A great and detailed documentation to explore
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingFeatureGrid;
