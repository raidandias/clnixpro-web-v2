import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Progress from '@/components/elements/base/progress/Progress';
import Tag from '@/components/elements/base/tag/Tag';

import CalendarWidget from '@/components/widgets/CalendarWidget';

const ElearningDashboard = () => {
  return (
    <Layout title="E-Learning Dashboard" color="muted">
      <main className="mt-6 md:mt-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <div className="relative mb-6 rounded-xl bg-gradient-to-r from-primary-700 to-primary-950">
              <div className="flex h-full items-stretch overflow-hidden rounded-3xl">
                <div className="w-full p-8 md:w-3/5 md:p-10 md:pe-0">
                  <h2 className="mb-2 font-sans text-2xl font-medium leading-tight text-white">
                    Welcome Back!
                  </h2>
                  <p className="text-sm leading-tight text-muted-100/80 md:max-w-sm ltablet:max-w-xs">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Proclivi currit oratio. Ita multa dicunt, quae.
                  </p>
                  <div className="mt-3">
                    <Link
                      href="#"
                      className="relative inline-flex h-12 w-full cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-center text-[.9rem] font-medium text-white transition-all duration-300 after:absolute after:start-0 after:top-0 after:h-full after:w-full after:rounded-xl after:bg-muted-100 after:opacity-20 after:transition-opacity after:duration-300 after:content-[''] hover:after:opacity-30 md:w-auto"
                    >
                      <span>View All Courses</span>

                      <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
              <Image
                className="absolute bottom-5 end-[-65px] hidden w-full max-w-xs md:-end-8 md:block lg:max-w-sm"
                width={170}
                height={250}
                src="/img/illustrations/laptop-woman.svg"
                alt="Header image"
              />
            </div>

            <h4 className="mb-6 font-sans text-sm font-normal uppercase leading-tight tracking-wide text-muted-500 dark:text-muted-400">
              Your Courses
            </h4>

            <div className="mb-10 space-y-6">
              <Card
                color="contrast"
                className="flex flex-col overflow-hidden font-sans sm:mx-0 sm:w-auto sm:flex-row"
              >
                <div className="w-full bg-muted-200 px-8 py-6 dark:bg-muted-800 sm:w-1/3">
                  <p className="mb-2 text-xs uppercase tracking-wider text-muted-500 dark:text-muted-400 sm:mb-3">
                    course
                  </p>
                  <h3 className="text-xl capitalize text-muted-800 dark:text-muted-100">
                    javascript fundamentals
                  </h3>
                  <a
                    href="#"
                    className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-500 sm:mt-8"
                  >
                    <span>View all chapters</span>
                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                  </a>
                </div>
                <div className="right flex w-full flex-col justify-between px-8 py-6 sm:w-2/3">
                  <div className="">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-500 dark:text-muted-400 sm:-mt-3 sm:mb-0">
                        chapter 4
                      </p>
                      <div className="w-full sm:w-64">
                        <Progress size="xs" color="primary" value={75} />
                        <p className="mt-1 w-full text-end text-xs text-muted-500 dark:text-muted-400">
                          6/9 Challenges
                        </p>
                      </div>
                    </div>
                    <h3 className="mt-1 text-xl font-medium capitalize text-muted-800 dark:text-muted-100">
                      callbacks & closures
                    </h3>
                  </div>
                  <div className="mt-6 w-full sm:mt-0 sm:flex sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar src="/img/avatars/24.svg" size="xxs" />
                      <div className="font-sans leading-none">
                        <p className="text-sm text-muted-800 dark:text-muted-100">
                          Anna Lopez
                        </p>
                        <p className="text-xs text-muted-400">
                          5 hours duration
                        </p>
                      </div>
                    </div>
                    <ButtonLink
                      href="#"
                      shape="full"
                      size="sm"
                      color="primary"
                      className="mt-6 w-28 md:mt-0"
                    >
                      Continue
                    </ButtonLink>
                  </div>
                </div>
              </Card>

              <Card
                color="contrast"
                className="flex flex-col overflow-hidden font-sans sm:mx-0 sm:w-auto sm:flex-row"
              >
                <div className="w-full bg-muted-200 px-8 py-6 dark:bg-muted-800 sm:w-1/3">
                  <p className="mb-2 text-xs uppercase tracking-wider text-muted-500 dark:text-muted-400 sm:mb-3">
                    course
                  </p>
                  <h3 className="text-xl capitalize text-muted-800 dark:text-muted-100">
                    Mastering Express server basics
                  </h3>
                  <a
                    href="#"
                    className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-500 sm:mt-8"
                  >
                    <span>View all chapters</span>
                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                  </a>
                </div>
                <div className="right flex w-full flex-col justify-between px-8 py-6 sm:w-2/3">
                  <div className="">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-500 dark:text-muted-400 sm:-mt-3 sm:mb-0">
                        chapter 2
                      </p>
                      <div className="w-full sm:w-64">
                        <Progress size="xs" color="primary" value={20} />
                        <p className="mt-1 w-full text-end text-xs text-muted-500 dark:text-muted-400">
                          2/10 Challenges
                        </p>
                      </div>
                    </div>
                    <h3 className="mt-1 text-xl font-medium capitalize text-muted-800 dark:text-muted-100">
                      methods & functions
                    </h3>
                  </div>
                  <div className="mt-6 w-full sm:mt-0 sm:flex sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar src="/img/avatars/10.svg" size="xxs" />
                      <div className="font-sans leading-none">
                        <p className="text-sm text-muted-800 dark:text-muted-100">
                          Kendra Wilson
                        </p>
                        <p className="text-xs text-muted-400">
                          4 hours duration
                        </p>
                      </div>
                    </div>
                    <ButtonLink
                      href="#"
                      shape="full"
                      size="sm"
                      color="primary"
                      className="mt-6 w-28 md:mt-0"
                    >
                      Continue
                    </ButtonLink>
                  </div>
                </div>
              </Card>

              <Card
                color="contrast"
                className="flex flex-col overflow-hidden font-sans sm:mx-0 sm:w-auto sm:flex-row"
              >
                <div className="w-full bg-muted-200 px-8 py-6 dark:bg-muted-800 sm:w-1/3">
                  <p className="mb-2 text-xs uppercase tracking-wider text-muted-500 dark:text-muted-400 sm:mb-3">
                    course
                  </p>
                  <h3 className="text-xl capitalize text-muted-800 dark:text-muted-100">
                    Mixing frontend and UI/UX design
                  </h3>
                  <a
                    href="#"
                    className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-500 sm:mt-8"
                  >
                    <span>View all chapters</span>
                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                  </a>
                </div>
                <div className="right flex w-full flex-col justify-between px-8 py-6 sm:w-2/3">
                  <div className="">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-500 dark:text-muted-400 sm:-mt-3 sm:mb-0">
                        chapter 1
                      </p>
                      <div className="w-full sm:w-64">
                        <Progress size="xs" color="primary" value={50} />
                        <p className="mt-1 w-full text-end text-xs text-muted-500 dark:text-muted-400">
                          10/20 Challenges
                        </p>
                      </div>
                    </div>
                    <h3 className="mt-1 text-xl font-medium capitalize text-muted-800 dark:text-muted-100">
                      design & consistency
                    </h3>
                  </div>
                  <div className="mt-6 w-full sm:mt-0 sm:flex sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar src="/img/avatars/25.svg" size="xxs" />
                      <div className="font-sans leading-none">
                        <p className="text-sm text-muted-800 dark:text-muted-100">
                          Melany Smith
                        </p>
                        <p className="text-xs text-muted-400">
                          5 hours duration
                        </p>
                      </div>
                    </div>
                    <ButtonLink
                      href="#"
                      shape="full"
                      size="sm"
                      color="primary"
                      className="mt-6 w-28 md:mt-0"
                    >
                      Continue
                    </ButtonLink>
                  </div>
                </div>
              </Card>
            </div>

            <h4 className="mb-6 font-sans text-sm font-normal uppercase leading-tight tracking-wide text-muted-500 dark:text-muted-400">
              Popular Courses
            </h4>

            <div className="mb-10">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="relative">
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="group relative overflow-hidden p-5"
                  >
                    <div className="flex items-center gap-2">
                      <div className="mask mask-hexed flex h-16 w-16 items-center justify-center bg-muted-100 transition-colors duration-300 group-hover:bg-primary-500 dark:bg-muted-900 dark:group-hover:bg-primary-500">
                        <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                          <Icon
                            icon="ph:screencast-duotone"
                            className="h-6 w-6 text-primary-400"
                          />
                        </div>
                      </div>
                      <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Computer Science
                      </h4>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Proclivi currit oratio. Ita multa dicunt, quae vix
                        intellegam. Duo Reges: construction.
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-sans text-sm text-muted-400">
                        143 courses
                      </span>
                      <ButtonLink size="sm" shape="full" href="#">
                        All Courses
                      </ButtonLink>
                    </div>
                  </Card>
                </div>
                <div className="relative">
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="group relative overflow-hidden p-5"
                  >
                    <div className="flex items-center gap-2">
                      <div className="mask mask-hexed flex h-16 w-16 items-center justify-center bg-muted-100 transition-colors duration-300 group-hover:bg-success-500 dark:bg-muted-900 dark:group-hover:bg-success-500">
                        <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                          <Icon
                            icon="ph:storefront-duotone"
                            className="h-6 w-6 text-success-500"
                          />
                        </div>
                      </div>
                      <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                        E-Commerce
                      </h4>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Proclivi currit oratio. Ita multa dicunt, quae vix
                        intellegam. Duo Reges: construction.
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-sans text-sm text-muted-400">
                        69 courses
                      </span>
                      <ButtonLink size="sm" shape="full" href="#">
                        All Courses
                      </ButtonLink>
                    </div>
                  </Card>
                </div>
                <div className="relative">
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="group relative overflow-hidden p-5"
                  >
                    <div className="flex items-center gap-2">
                      <div className="mask mask-hexed flex h-16 w-16 items-center justify-center bg-muted-100 transition-colors duration-300 group-hover:bg-info-500 dark:bg-muted-900 dark:group-hover:bg-info-500">
                        <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                          <Icon
                            icon="ph:gauge-duotone"
                            className="h-6 w-6 text-info-500"
                          />
                        </div>
                      </div>
                      <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Data visualization
                      </h4>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Proclivi currit oratio. Ita multa dicunt, quae vix
                        intellegam. Duo Reges: construction.
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-sans text-sm text-muted-400">
                        67 courses
                      </span>
                      <ButtonLink size="sm" shape="full" href="#">
                        All Courses
                      </ButtonLink>
                    </div>
                  </Card>
                </div>
                <div className="relative">
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="group relative overflow-hidden p-5"
                  >
                    <div className="flex items-center gap-2">
                      <div className="mask mask-hexed flex h-16 w-16 items-center justify-center bg-muted-100 transition-colors duration-300 group-hover:bg-danger-500 dark:bg-muted-900 dark:group-hover:bg-danger-500">
                        <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                          <Icon
                            icon="ph:megaphone-simple-duotone"
                            className="h-6 w-6 text-danger-500"
                          />
                        </div>
                      </div>
                      <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Marketing
                      </h4>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Proclivi currit oratio. Ita multa dicunt, quae vix
                        intellegam. Duo Reges: construction.
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-sans text-sm text-muted-400">
                        221 courses
                      </span>
                      <ButtonLink size="sm" shape="full" href="#">
                        All Courses
                      </ButtonLink>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 ltablet:col-span-4">
            <Card color="contrast" className="relative z-0 p-4">
              <div className="relative h-40 w-full">
                <Image
                  className="h-full w-full rounded-lg object-cover object-top"
                  src="/img/ui/8.png"
                  height={750}
                  width={1260}
                  alt=""
                />
                <button
                  type="button"
                  className="group absolute inset-x-0 -bottom-8 z-10 mx-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-white dark:bg-muted-950"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 transition-colors duration-300 group-hover:bg-success-500">
                    <Icon
                      icon="mingcute:play-fill"
                      className="h-5 w-5 text-white"
                    />
                  </span>
                </button>
              </div>
              <div className="relative mt-10 space-y-1 font-sans">
                <h3 className="text-base font-normal leading-snug text-muted-800 dark:text-muted-100">
                  Create an elegant UI kit from scratch using Tailwind CSS and
                  Next.js
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  In this course you will learn the basics of UI kit creation,
                  including base elements, forms as well as...
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar src="/img/avatars/15.svg" size="xs" />
                  <div className="font-sans leading-none">
                    <p className="text-sm text-muted-800 dark:text-muted-100">
                      Josh Meyers
                    </p>
                    <p className="text-xs text-muted-400">5 hours duration</p>
                  </div>
                </div>
                <div>
                  <Tag shape="full" className="flex items-center">
                    <span>Rating:</span>
                    <Icon
                      icon="uiw:star-on"
                      className="h-3 w-3 text-yellow-400"
                    />
                    <span className="font-semibold">4.9</span>
                  </Tag>
                </div>
              </div>
            </Card>

            <Card color="contrast" className="p-6">
              <p className="mb-4 font-sans text-base font-normal text-muted-800 dark:text-muted-100">
                Popular topics
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag shape="curved" color="muted">
                  Politics
                </Tag>
                <Tag shape="curved" color="muted">
                  Economy
                </Tag>
                <Tag shape="curved" color="muted">
                  History
                </Tag>
                <Tag shape="curved" color="primary" variant="pastel">
                  Marketing
                </Tag>
                <Tag shape="curved" color="primary" variant="pastel">
                  Management
                </Tag>
                <Tag shape="curved" color="muted">
                  Business
                </Tag>
                <Tag shape="curved" color="muted">
                  E-Learning
                </Tag>
                <Tag shape="curved" color="primary" variant="pastel">
                  Startups
                </Tag>
              </div>
            </Card>
            <Card color="contrast" className="flex flex-col gap-2 p-3">
              <Card
                shape="smooth"
                color="contrast"
                className="flex items-center gap-2 p-5"
              >
                <Avatar src="/img/avatars/10.svg" size="xs" />

                <div className="relative">
                  <h4 className="font-sans text-sm font-normal text-muted-800 dark:text-muted-100">
                    Kendra Wilson
                  </h4>
                  <p className="text-xs leading-none text-muted-400">
                    2 new courses · 30 mins ago
                  </p>
                </div>
                <div className="ms-auto">
                  <DropdownAction orientation="end">
                    <ActionItem
                      icon="ph:television-duotone"
                      text="Watch"
                      subtext="Resume where you left"
                    />
                    <ActionItem
                      icon="ph:confetti-duotone"
                      text="Learn"
                      subtext="Free learning material"
                    />
                    <ActionItem
                      icon="ph:bell-slash-duotone"
                      text="Dismiss"
                      subtext="Dismiss this item"
                    />
                  </DropdownAction>
                </div>
              </Card>
              <Card
                shape="smooth"
                color="contrast"
                className="flex items-center gap-2 p-5"
              >
                <Avatar src="/img/avatars/8.svg" size="xs" />

                <div className="relative">
                  <h4 className="font-sans text-sm font-normal text-muted-800 dark:text-muted-100">
                    John Baxter
                  </h4>
                  <p className="text-xs leading-none text-muted-400">
                    Live starts in 2hours · 40 mins ago
                  </p>
                </div>
                <div className="ms-auto">
                  <DropdownAction orientation="end">
                    <ActionItem
                      icon="ph:television"
                      text="Watch"
                      subtext="Resume where you left"
                    />
                    <ActionItem
                      icon="ph:confetti-duotone"
                      text="Learn"
                      subtext="Free learning material"
                    />
                    <ActionItem
                      icon="ph:bell-"
                      text="Dismiss"
                      subtext="Dismiss this item"
                    />
                  </DropdownAction>
                </div>
              </Card>
              <Card
                shape="smooth"
                color="contrast"
                className="flex items-center gap-2 p-5"
              >
                <Avatar src="/img/avatars/24.svg" size="xs" />

                <div className="relative">
                  <h4 className="font-sans text-sm font-normal text-muted-800 dark:text-muted-100">
                    Anna Lopez
                  </h4>
                  <p className="text-xs leading-none text-muted-400">
                    Finished level 2 · 5 hours ago
                  </p>
                </div>
                <div className="ms-auto">
                  <DropdownAction orientation="end">
                    <ActionItem
                      icon="ph:television"
                      text="Watch"
                      subtext="Resume where you left"
                    />
                    <ActionItem
                      icon="ph:confetti-duotone"
                      text="Learn"
                      subtext="Free learning material"
                    />
                    <ActionItem
                      icon="ph:bell-"
                      text="Dismiss"
                      subtext="Dismiss this item"
                    />
                  </DropdownAction>
                </div>
              </Card>
              <Card
                shape="smooth"
                color="contrast"
                className="flex items-center gap-2 p-5"
              >
                <Avatar src="/img/avatars/25.svg" size="xs" />

                <div className="relative">
                  <h4 className="font-sans text-sm font-normal text-muted-800 dark:text-muted-100">
                    Melany Wright
                  </h4>
                  <p className="text-xs leading-none text-muted-400">
                    Finished level 1 · 15 hours ago
                  </p>
                </div>
                <div className="ms-auto">
                  <DropdownAction orientation="end">
                    <ActionItem
                      icon="ph:television"
                      text="Watch"
                      subtext="Resume where you left"
                    />
                    <ActionItem
                      icon="ph:confetti-duotone"
                      text="Learn"
                      subtext="Free learning material"
                    />
                    <ActionItem
                      icon="ph:bell-"
                      text="Dismiss"
                      subtext="Dismiss this item"
                    />
                  </DropdownAction>
                </div>
              </Card>
            </Card>

            <Card
              shape="smooth"
              color="contrast"
              className="flex flex-col gap-4 p-8"
            >
              <CalendarWidget />
              <div className="flex items-center gap-2 px-2">
                <IconButton color="default" variant="solid">
                  <Icon icon="lucide:plus" className="h-4 w-4" />
                </IconButton>
                <span className="block text-sm text-muted-400">
                  Add reminder
                </span>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ElearningDashboard;
