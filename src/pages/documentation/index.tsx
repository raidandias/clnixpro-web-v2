import React from 'react';
import { Icon } from '@iconify/react';
import Link from 'next/link';
import Layout from '@/layouts/Default';

import LogoText from '@/components/vector/LogoText';
import Card from '@/components/elements/base/card/Card';

import { base, form, addon } from '@/data/documentation';

const Documentation = () => {
  return (
    <Layout title="Documentation" color="muted">
      <main>
        <div className="relative z-0 mx-auto max-w-4xl pb-16">
          <div className="flex flex-col gap-3 pb-16 text-center">
            <h2 className="font-sans text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
              <span>Welcome to</span>
            </h2>
            <LogoText className="mx-auto h-8 text-muted-900 dark:text-white" />
          </div>
          <Card shape="smooth" color="contrast" className="mb-4 p-8 sm:mb-6">
            <div className="mask mask-hexed absolute inset-x-0 -top-10 mx-auto mb-2 flex h-[84px] w-[84px] shrink-0 items-center justify-center">
              <div className="absolute inset-0 flex h-full w-full animate-spin-slow items-center justify-center bg-gradient-to-tr from-primary-100 to-primary-500 blur-sm transition-all duration-200 dark:from-primary-800"></div>
              <div className="mask mask-hexed flex h-[80px] w-[80px] items-center justify-center bg-white dark:bg-muted-950">
                <Icon
                  icon="ph:mountains-duotone"
                  className="h-8 w-8 text-primary-500"
                />
              </div>
            </div>
            <div className="space-y-2 pt-6 text-center">
              <h3 className="font-sans text-lg font-normal text-muted-800 dark:text-muted-100">
                <span>Xpulse documentation</span>
              </h3>
              <p className="mx-auto max-w-2xl font-sans text-sm text-muted-500 dark:text-muted-400">
                Welcome to the Xpulse documentation hub. You are here because
                you ran the
                <code className="mx-1 rounded bg-muted-100 p-1 font-mono text-primary-500 dark:bg-muted-700/70">
                  pnpm dev
                </code>
                after installing using the{' '}
                <code className="mx-1 rounded bg-muted-100 p-1 font-mono text-primary-500 dark:bg-muted-700/70">
                  pnpm install
                </code>
                command in your terminal. Explore the various resources below as
                well as the component documentation reference.
              </p>
            </div>
          </Card>

          <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-6 sm:grid-cols-2 sm:gap-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <Link href="/documentation/quick-start" className="relative">
                <Card
                  shape="smooth"
                  color="contrast"
                  shadow="hover"
                  className="relative z-10 h-full p-4 hover:!border-primary-500"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <div className="mask mask-hexed relative flex h-16 w-16 shrink-0 items-center justify-center">
                      <div className="absolute inset-0 flex h-full w-full animate-spin-slow items-center justify-center bg-gradient-to-tr from-primary-100 to-primary-500 blur-sm transition-all duration-200 dark:from-primary-800"></div>
                      <div className="mask mask-hexed flex h-[60px] w-[60px] items-center justify-center bg-white dark:bg-muted-950">
                        <Icon
                          icon="ph:rocket-duotone"
                          className="h-6 w-6 text-primary-500"
                        />
                      </div>
                    </div>
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-300">
                      Quickstart guide
                    </span>
                  </div>
                </Card>
              </Link>
              <Link
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="relative"
              >
                <Card
                  shape="smooth"
                  color="contrast"
                  shadow="hover"
                  className="relative z-10 h-full p-4 hover:!border-violet-500"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <div className="mask mask-hexed relative flex h-16 w-16 shrink-0 items-center justify-center">
                      <div className="absolute inset-0 flex h-full w-full animate-spin-slow items-center justify-center bg-gradient-to-tr from-violet-100 to-violet-500 blur-sm transition-all duration-200 dark:from-violet-800"></div>
                      <div className="mask mask-hexed flex h-[60px] w-[60px] items-center justify-center bg-white dark:bg-muted-950">
                        <Icon
                          icon="file-icons:nextjs"
                          className="relative -top-0.5 h-6 w-6 text-violet-500"
                        />
                      </div>
                    </div>
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-300">
                      Next.js docs
                    </span>
                  </div>
                </Card>
              </Link>
              <Link
                href="https://cssninja.io/faq/github-access"
                target="_blank"
                rel="noopener noreferrer"
                className="relative"
              >
                <Card
                  shape="smooth"
                  color="contrast"
                  shadow="hover"
                  className="relative z-10 h-full p-4 hover:!border-purple-500"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <div className="mask mask-hexed relative flex h-16 w-16 shrink-0 items-center justify-center">
                      <div className="absolute inset-0 flex h-full w-full animate-spin-slow items-center justify-center bg-gradient-to-tr from-purple-100 to-purple-500 blur-sm transition-all duration-200 dark:from-purple-800"></div>
                      <div className="mask mask-hexed flex h-[60px] w-[60px] items-center justify-center bg-white dark:bg-muted-950">
                        <Icon
                          icon="fa6-brands:github"
                          className="relative -top-0.5 h-5 w-5 text-purple-500"
                        />
                      </div>
                    </div>
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-300">
                      Github Access
                    </span>
                  </div>
                </Card>
              </Link>
              <Link
                href="https://go.cssninja.io/discord"
                target="_blank"
                rel="noopener noreferrer"
                className="relative"
              >
                <Card
                  shape="smooth"
                  color="contrast"
                  shadow="hover"
                  className="relative z-10 h-full p-4 hover:!border-blue-500"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <div className="mask mask-hexed relative flex h-16 w-16 shrink-0 items-center justify-center">
                      <div className="absolute inset-0 flex h-full w-full animate-spin-slow items-center justify-center bg-gradient-to-tr from-blue-100 to-blue-500 blur-sm transition-all duration-200 dark:from-blue-800"></div>
                      <div className="mask mask-hexed flex h-[60px] w-[60px] items-center justify-center bg-white dark:bg-muted-950">
                        <Icon
                          icon="fa6-brands:discord"
                          className="relative -top-0.5 h-5 w-5 text-blue-500"
                        />
                      </div>
                    </div>
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-300">
                      Discord Server
                    </span>
                  </div>
                </Card>
              </Link>
            </div>
            <Link
              href="https://docs.cssninja.io/xpulse"
              target="_blank"
              rel="noopener noreferrer"
              className="relative"
            >
              <Card
                shape="smooth"
                color="contrast"
                shadow="hover"
                className="relative z-10 p-5 hover:!border-primary-500"
              >
                <div className="gridlines-contrast relative mb-4 flex h-40 w-full items-center justify-center overflow-hidden">
                  <div className="mask mask-hexed relative mb-2 flex h-[84px] w-[84px] shrink-0 items-center justify-center">
                    <div className="absolute inset-0 flex h-full w-full animate-spin-slow items-center justify-center bg-gradient-to-tr from-primary-100 to-primary-500 blur-sm transition-all duration-200 dark:from-primary-800"></div>
                    <div className="mask mask-hexed flex h-[80px] w-[80px] items-center justify-center bg-white dark:bg-muted-950">
                      <Icon
                        icon="ph:book-open-duotone"
                        className="h-7 w-7 text-primary-500"
                      />
                    </div>
                  </div>
                  <div className="absolute -end-4 bottom-0 h-full w-24 scale-105 bg-white blur-lg dark:bg-muted-950"></div>
                </div>
                <div>
                  <h3 className="mx-auto font-sans text-base font-normal leading-tight text-muted-800 dark:text-white">
                    Online documentation
                  </h3>
                  <p className="mx-auto my-2 font-sans text-sm text-muted-500 dark:text-muted-100 dark:opacity-60">
                    Xpulse ships with an online documentation that is essential
                    to get started with the project structure, dependencies,
                    best practices as well as additional resources.
                  </p>
                </div>
              </Card>
            </Link>
          </div>

          <div className="flex items-center py-4">
            <div className="h-px grow bg-muted-200 dark:bg-muted-800"></div>
            <span className="rounded-full bg-primary-500 px-4 py-2 font-sans text-xs font-medium text-muted-100 shadow-xl shadow-muted-300/30 dark:shadow-muted-800/20">
              Base Elements
            </span>
            <div className="h-px grow bg-muted-200 dark:bg-muted-800"></div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
            {base?.map((component, index) => (
              <Link key={index} href={component.href} className="group">
                <Card
                  color="contrast"
                  shape="smooth"
                  shadow="hover"
                  className="flex items-center gap-2 p-4 group-hover:!border-primary-500"
                >
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    <Icon
                      icon={component.icon}
                      className="relative z-10 h-5 w-5 text-primary-500"
                    />
                    <div className="mask mask-blob absolute inset-0 z-0 h-full w-full scale-0 bg-primary-500/10 transition-transform duration-300 group-hover:scale-[0.85] dark:bg-primary-500/10"></div>
                  </div>
                  <div>
                    <h3 className="mx-auto font-sans text-base font-normal leading-tight text-muted-800 dark:text-white">
                      {component.title}
                    </h3>
                    <p className="mx-auto font-sans text-xs text-muted-500 dark:text-muted-100 dark:opacity-60">
                      {component.subtitle}
                    </p>
                  </div>
                  <div className="ms-auto">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Icon
                        icon="lucide:arrow-right"
                        className="h-4 w-4 -translate-x-1 text-primary-500 transition-transform duration-300 group-hover:translate-x-0"
                      />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex items-center py-4">
            <div className="h-px grow bg-muted-200 dark:bg-muted-800"></div>
            <span className="rounded-full bg-primary-500 px-4 py-2 font-sans text-xs font-medium text-muted-100 shadow-xl shadow-muted-300/30 dark:shadow-muted-800/20">
              Form Elements
            </span>
            <div className="h-px grow bg-muted-200 dark:bg-muted-800"></div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
            {form?.map((component, index) => (
              <Link key={index} href={component.href} className="group">
                <Card
                  color="contrast"
                  shape="smooth"
                  shadow="hover"
                  className="flex items-center gap-2 p-4 group-hover:!border-primary-500"
                >
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    <Icon
                      icon={component.icon}
                      className="relative z-10 h-5 w-5 text-primary-500"
                    />
                    <div className="mask mask-blob absolute inset-0 z-0 h-full w-full scale-0 bg-primary-500/10 transition-transform duration-300 group-hover:scale-[0.85] dark:bg-primary-500/10"></div>
                  </div>
                  <div>
                    <h3 className="mx-auto font-sans text-base font-normal leading-tight text-muted-800 dark:text-white">
                      {component.title}
                    </h3>
                    <p className="mx-auto font-sans text-xs text-muted-500 dark:text-muted-100 dark:opacity-60">
                      {component.subtitle}
                    </p>
                  </div>
                  <div className="ms-auto">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Icon
                        icon="lucide:arrow-right"
                        className="h-4 w-4 -translate-x-1 text-primary-500 transition-transform duration-300 group-hover:translate-x-0"
                      />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex items-center py-4">
            <div className="h-px grow bg-muted-200 dark:bg-muted-800"></div>
            <span className="rounded-full bg-primary-500 px-4 py-2 font-sans text-xs font-medium text-muted-100 shadow-xl shadow-muted-300/30 dark:shadow-muted-800/20">
              Addons & Plugins
            </span>
            <div className="h-px grow bg-muted-200 dark:bg-muted-800"></div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
            {addon?.map((component, index) => (
              <Link key={index} href={component.href} className="group">
                <Card
                  color="contrast"
                  shape="smooth"
                  shadow="hover"
                  className="flex items-center gap-2 p-4 group-hover:!border-primary-500"
                >
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    <Icon
                      icon={component.icon}
                      className="relative z-10 h-5 w-5 text-primary-500"
                    />
                    <div className="mask mask-blob absolute inset-0 z-0 h-full w-full scale-0 bg-primary-500/10 transition-transform duration-300 group-hover:scale-[0.85] dark:bg-primary-500/10"></div>
                  </div>
                  <div>
                    <h3 className="mx-auto font-sans text-base font-normal leading-tight text-muted-800 dark:text-white">
                      {component.title}
                    </h3>
                    <p className="mx-auto font-sans text-xs text-muted-500 dark:text-muted-100 dark:opacity-60">
                      {component.subtitle}
                    </p>
                  </div>
                  <div className="ms-auto">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Icon
                        icon="lucide:arrow-right"
                        className="h-4 w-4 -translate-x-1 text-primary-500 transition-transform duration-300 group-hover:translate-x-0"
                      />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Documentation;
