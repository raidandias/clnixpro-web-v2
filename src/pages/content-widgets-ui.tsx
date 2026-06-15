import React from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Progress from '@/components/elements/base/progress/Progress';
import Tag from '@/components/elements/base/tag/Tag';

const ContentWidgetsUi = () => {
  return (
    <Layout title="UI Widgets" color="muted">
      <main>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light leading-[1.125] text-muted-800 dark:text-muted-100">
              UI Widgets
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 lg:col-span-4 ltablet:col-span-4">
            <div className="flex flex-col gap-6">
              <Card
                color="contrast"
                className="relative flex h-full w-full flex-col p-6"
              >
                <div className="z-50 ms-auto">
                  <DropdownAction orientation="end">
                    <ActionItem
                      icon="ph:bookmark-simple-duotone"
                      text="Bookmark Post"
                      subtext="Open this post"
                    />
                    <ActionItem
                      icon="ph:bell-simple-duotone"
                      text="Subscribe"
                      subtext="Subscribe to this post"
                    />

                    <ActionItem
                      icon="ph:warning-duotone"
                      text="Report"
                      subtext="Report this content"
                    />
                  </DropdownAction>
                </div>
                <div className="mb-8 flex flex-col items-center justify-center font-sans">
                  <div className="my-2 flex h-20 w-20 items-center justify-center rounded-full bg-primary-500/10 text-primary-500 dark:bg-primary-500/20">
                    <Icon
                      icon="iconamoon:cloud-yes-thin"
                      className="h-10 w-10"
                    />
                  </div>
                  <h4 className="mt-3 text-lg font-normal text-muted-800 dark:text-muted-100">
                    Cloud storage
                  </h4>
                  <p className="px-5 text-center text-sm font-normal text-muted-400 md:!px-0 xl:!px-8">
                    Track and monitor your storage usage
                  </p>
                </div>
                <div className="flex flex-col">
                  <div className="flex justify-between font-sans">
                    <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                      28.4 GB
                    </p>
                    <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                      50 GB
                    </p>
                  </div>
                  <Progress value={55} size="sm" />
                </div>
              </Card>

              <Card color="contrast" className="flex gap-3 p-5">
                <IconBox icon="logos:google-icon" />
                <div className="grow">
                  <p className="mb-2 font-sans text-base font-normal text-muted-800 dark:text-muted-100">
                    8.79 GB of 15 GB storage used
                  </p>
                  <Progress value={75} size="xs" />
                  <p className="mt-2 font-sans text-xs text-muted-400">
                    You&lsquo;ve got 15 GB of storage
                  </p>
                </div>
              </Card>

              <div className="w-full rounded-xl bg-gradient-to-br from-indigo-600 to-blue-300 p-4 font-sans">
                <div className="mb-2 p-2">
                  <div className="text-center text-lg">
                    <div className="flex items-center justify-center gap-1 leading-tight text-white">
                      <Icon icon="mdi:map-marker" className="h-5 w-5" />
                      <span>Paris</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm leading-tight text-muted-200">
                      Fri 12 October 10:23 am
                    </div>
                  </div>
                </div>
                <div className="mb-1 p-1">
                  <div className="flex">
                    <div className="flex flex-1 items-end justify-center text-center text-7xl text-white">
                      <Icon icon="fa6-solid:cloud" className="h-16 w-16" />
                      <span>31°</span>
                    </div>
                  </div>
                </div>
                <div className="mb-2 p-2">
                  <div className="text-center">
                    <div className="text-lg leading-tight text-white">
                      34°/26° Feels like 36°
                    </div>
                    <div className="text-lg font-medium leading-tight text-white">
                      Cloudy
                    </div>
                  </div>
                </div>
                <div className="mb-1 text-xs text-white">Today</div>
                <div className="mb-2 flex rounded-xl bg-indigo-200 bg-opacity-20 p-2">
                  <div className="flex-1 text-center text-white ">
                    <div className="text-xs">8:30 am</div>
                    <div className="flex justify-center">
                      <Icon icon="solar:cloud-bold" />
                    </div>
                    <div className="text-xs">27°</div>
                  </div>
                  <div className="flex-1 text-center text-white">
                    <div className="text-xs">11:30 am</div>
                    <div className="flex justify-center">
                      <Icon icon="solar:cloud-sun-2-bold" />
                    </div>
                    <div className="text-xs">29°</div>
                  </div>
                  <div className="flex-1 text-center text-white">
                    <div className="text-xs">3:30 pm</div>
                    <div className="flex justify-center">
                      <Icon icon="solar:cloud-sun-2-bold" />
                    </div>
                    <div className="text-xs">27°</div>
                  </div>
                  <div className="flex-1 text-center text-white">
                    <div className="text-xs">7:30 pm</div>
                    <div className="flex justify-center">
                      <Icon icon="solar:cloud-bolt-bold" />
                    </div>
                    <div className="text-xs">26°</div>
                  </div>
                </div>
              </div>

              <Card color="contrast" className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center space-x-2">
                    <Image
                      src="/img/logo/companies/paypal.svg"
                      className="h-10 w-10"
                      alt="PayPal logo"
                      height={120}
                      width={120}
                    />
                    <div>
                      <h3 className="font-heading font-semibold leading-4 text-muted-800 dark:text-muted-50">
                        PayPal
                      </h3>
                      <p className="font-alt text-xs text-muted-400">
                        Payment Captured
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Tag shape="full" color="success" shadow="success">
                      +$2,871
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

              <Card color="contrast" className="p-6 lg:p-8">
                <div className="flex gap-1">
                  <Icon
                    icon="uiw:star-on"
                    className="h-4 w-4 text-yellow-400"
                  />
                  <Icon
                    icon="uiw:star-on"
                    className="h-4 w-4 text-yellow-400"
                  />
                  <Icon
                    icon="uiw:star-on"
                    className="h-4 w-4 text-yellow-400"
                  />
                  <Icon
                    icon="uiw:star-on"
                    className="h-4 w-4 text-yellow-400"
                  />
                  <Icon
                    icon="uiw:star-on"
                    className="h-4 w-4 text-yellow-400"
                  />
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-400">
                  October 22, 2023
                </p>
                <div className="mt-6 flex items-center space-x-1 text-muted-400">
                  <p className="text-sm capitalize leading-5">Service</p>
                  <span>&bull;</span>
                  <p className="text-sm">UI/UX Design</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium text-muted-800 dark:text-muted-100">
                    A fine and professional agency
                  </h3>
                  <p className="text-sm leading-5 text-muted-500 dark:text-muted-400">
                    There&lsquo;s not much to say about Css Ninja&lsquo;s design
                    services that hasn&lsquo;t been said already. There&lsquo;s
                    a reason they&lsquo;re so highly rated. The designs I
                    ordered were so impeccable that I wondered why I&lsquo;d
                    hire people for that in my own company. Simply amazing!
                  </p>
                </div>
                <div className="mt-6 flex items-center space-x-2">
                  <div className="flex flex-shrink-0 rounded-full border border-muted-200">
                    <Avatar src="/img/avatars/20.svg" size="xs" />
                  </div>
                  <div>
                    <span className="block text-sm font-medium leading-5 text-muted-800 dark:text-muted-100">
                      Howard Stern
                    </span>
                    <span className="block text-xs text-muted-400">
                      CEO at Acme Inc.
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-4 ltablet:col-span-4">
            <div className="flex flex-col gap-6">
              <Card color="contrast" className="p-4">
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

              <Card color="contrast" className="p-6 text-center font-sans">
                <form>
                  <h3 className="mb-1 text-lg font-normal text-muted-800 dark:text-muted-100">
                    Are you satisfied with our service?
                  </h3>
                  <p className="text-sm text-muted-500 dark:text-muted-400">
                    We need your feedback to improve
                  </p>
                  <div className="my-6 flex justify-center gap-10">
                    <div className="group relative">
                      <input
                        type="radio"
                        name="face_rating"
                        id="rating-1"
                        value="1"
                        className="peer absolute start-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 grayscale transition-colors duration-200 group-hover:bg-muted-100 peer-checked:grayscale-0 dark:bg-muted-900 dark:group-hover:bg-muted-800">
                        <Icon
                          icon="twemoji:frowning-face"
                          className="h-8 w-8"
                        />
                      </div>
                    </div>
                    <div className="group relative">
                      <input
                        type="radio"
                        name="face_rating"
                        id="rating-2"
                        value="2"
                        className="peer absolute start-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 grayscale transition-colors duration-200 group-hover:bg-muted-100 peer-checked:grayscale-0 dark:bg-muted-900 dark:group-hover:bg-muted-800">
                        <Icon
                          icon="twemoji:expressionless-face"
                          className="h-8 w-8"
                        />
                      </div>
                    </div>
                    <div className="group relative">
                      <input
                        type="radio"
                        name="face_rating"
                        id="rating-3"
                        value="3"
                        className="peer absolute start-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                        defaultChecked
                      />
                      <div className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 grayscale transition-colors duration-200 group-hover:bg-muted-100 peer-checked:grayscale-0 dark:bg-muted-900 dark:group-hover:bg-muted-800">
                        <Icon
                          icon="twemoji:grinning-face"
                          className="h-8 w-8"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <Button type="button" className="w-24">
                      Skip
                    </Button>
                    <Button type="submit" color="primary" className="w-24">
                      Submit
                    </Button>
                  </div>
                </form>
              </Card>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Card shape="curved" color="contrast" className="p-6 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-400 dark:bg-yellow-500/20">
                      <Icon icon="lucide:smile" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Followers
                    </span>
                  </div>
                  <span className="mt-4 block text-4xl font-medium text-muted-800 dark:text-muted-100">
                    1,591
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-success-500">+6%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
                <Card shape="curved" color="contrast" className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger-500/10 text-danger-500 dark:bg-danger-500/20">
                      <Icon icon="lucide:heart" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Likes
                    </span>
                  </div>
                  <span className="mt-4 block text-4xl font-medium text-muted-800 dark:text-muted-100">
                    2,974
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-success-500">+17%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
                <Card shape="curved" color="contrast" className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-info-500/10 text-info-500 dark:bg-info-500/20">
                      <Icon icon="lucide:message-circle" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Comments
                    </span>
                  </div>
                  <span className="mt-4 block text-4xl font-medium text-muted-800 dark:text-muted-100">
                    621
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-danger-500">-3%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
                <Card shape="curved" color="contrast" className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success-500/10 text-success-500 dark:bg-success-500/20">
                      <Icon icon="lucide:users" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Followers
                    </span>
                  </div>
                  <span className="mt-4 block text-4xl font-medium text-muted-800 dark:text-muted-100">
                    8,792
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-success-500">+11%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
              </div>

              <Card color="contrast" className="p-4 lg:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center space-x-2">
                    <a href="#">
                      <Avatar src="/img/avatars/22.svg" size="sm">
                        <div className="absolute bottom-0 end-0 flex h-5 w-5 items-center justify-center rounded-full bg-white">
                          <div className="flex h-4 w-4 items-center justify-center">
                            <Icon icon="circle-flags:fr" className="h-4 w-4" />
                          </div>
                        </div>
                      </Avatar>
                      <span className="sr-only">Avatar</span>
                    </a>
                    <div>
                      <h3 className="font-sans font-medium leading-6 text-muted-800 dark:text-muted-100">
                        Karine Lefebvre
                      </h3>
                      <p className="font-sans text-xs text-muted-400">
                        UI/UX Designer
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" color="primary">
                      Hire Now
                    </Button>
                  </div>
                </div>
              </Card>

              <Card
                color="contrast"
                className="space-y-5 p-6 font-sans lg:p-8 ptablet:p-8 ltablet:p-6"
              >
                <div className="flex">
                  <div className="me-4 flex flex-col">
                    <div className="relative mb-3">
                      <Avatar src="/img/avatars/15.svg" size="xs" />
                    </div>
                    <div className="relative flex flex-grow justify-center">
                      <span className="absolute h-full w-0.5 rounded-full bg-muted-200 dark:bg-muted-800"></span>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                            Josh Meyers
                          </div>
                          <div className="text-xs text-muted-400">
                            Oct 23, 2020 at 3:19pm
                          </div>
                        </div>
                        <DropdownAction orientation="end">
                          <ActionItem
                            icon="ph:pencil-duotone"
                            text="Edit"
                            subtext="Edit this comment"
                          />
                          <ActionItem
                            icon="ph:bell-simple-duotone"
                            text="Subscribe"
                            subtext="Subscribe to this feed"
                          />

                          <ActionItem
                            icon="ph:warning-duotone"
                            text="Report"
                            subtext="Report this comment"
                          />
                        </DropdownAction>
                      </div>
                      <p className="text-sm text-muted-500 dark:text-muted-400">
                        Lorem ipsum dolor sit amet consectetur, adipisicing
                        elit. At molestias aliquam, vel veritatis, et nostrum
                        explicabo beatae provident ipsa nemo qui, est nesciunt
                        itaque?
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex">
                  <div className="me-4 flex flex-col">
                    <div className="relative mb-3">
                      <Avatar src="/img/avatars/10.svg" size="xs" />
                    </div>
                    <div className="relative flex flex-grow justify-center">
                      <span className="absolute h-full w-0.5 rounded-full bg-muted-200 dark:bg-muted-800"></span>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                            Kendra Wilson
                          </div>
                          <div className="text-xs text-muted-400">
                            Oct 23, 2020 at 4:12pm
                          </div>
                        </div>
                        <DropdownAction orientation="end">
                          <ActionItem
                            icon="ph:pencil-duotone"
                            text="Edit"
                            subtext="Edit this comment"
                          />
                          <ActionItem
                            icon="ph:bell-simple-duotone"
                            text="Subscribe"
                            subtext="Subscribe to this feed"
                          />

                          <ActionItem
                            icon="ph:warning-duotone"
                            text="Report"
                            subtext="Report this comment"
                          />
                        </DropdownAction>
                      </div>
                      <p className="text-sm text-muted-500 dark:text-muted-400">
                        Lorem ipsum dolor sit amet consectetur, adipisicing
                        elit. At molestias aliquam, vel veritatis, et nostrum
                        explicabo beatae provident ipsa nemo qui.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex">
                  <div className="me-4 flex flex-col">
                    <div className="relative mb-3">
                      <Avatar src="/img/avatars/24.svg" size="xs" />
                    </div>
                    <div className="relative flex flex-grow justify-center">
                      <span className="absolute h-full w-0.5 rounded-full bg-muted-200 dark:bg-muted-800"></span>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                            Anna Lopez
                          </div>
                          <div className="text-xs text-muted-400">
                            Oct 23, 2020 at 6:31pm
                          </div>
                        </div>
                        <DropdownAction orientation="end">
                          <ActionItem
                            icon="ph:pencil-duotone"
                            text="Edit"
                            subtext="Edit this comment"
                          />
                          <ActionItem
                            icon="ph:bell-simple-duotone"
                            text="Subscribe"
                            subtext="Subscribe to this feed"
                          />

                          <ActionItem
                            icon="ph:warning-duotone"
                            text="Report"
                            subtext="Report this comment"
                          />
                        </DropdownAction>
                      </div>
                      <p className="text-sm text-muted-500 dark:text-muted-400">
                        Lorem ipsum dolor sit amet consectetur, adipisicing
                        elit. At molestias aliquam, vel veritatis, et nostrum
                        explicabo beatae provident ipsa nemo qui, est nesciunt
                        itaque?
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-4 ltablet:col-span-4">
            <div className="flex flex-col gap-6">
              <Card color="contrast" className="p-6 font-sans">
                <h3 className="mb-3.5 text-lg font-normal text-muted-800 dark:text-muted-100">
                  Delete this record?
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  Are you sure you want to remove this record? Make sure you
                  don&lsquo;t need it anymore as it will be deleted and you
                  won&lsquo;t be able to recover it.
                </p>
                <div className="mb-6 mt-4 inline-flex items-center">
                  <Checkbox
                    id="checkbox-primary-5"
                    label="Don't show this again
"
                    shape="full"
                    color="primary"
                  />
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Button className="w-full">Cancel</Button>
                  <Button color="primary" className="w-full">
                    Confirm
                  </Button>
                </div>
              </Card>

              <Card color="contrast" className="p-6 text-center font-sans">
                <IconBox
                  icon="ph:warning-duotone"
                  variant="pastel"
                  color="danger"
                  className="mx-auto mb-4"
                />
                <h3 className="mb-1 text-lg font-normal text-muted-800 dark:text-muted-100">
                  No account found
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  To access full service and features, you&lsquo;ll need to sign
                  up for a subscription account.
                </p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <Button className="w-full">Cancel</Button>
                  <Button color="primary" className="w-full">
                    Sign Up
                  </Button>
                </div>
              </Card>

              <Card color="contrast" className="p-6 text-center font-sans">
                <IconBox
                  icon="ph:check-circle-duotone"
                  variant="pastel"
                  color="success"
                  className="mx-auto mb-4"
                />
                <h3 className="mb-1 text-lg font-normal text-muted-800 dark:text-muted-100">
                  Account created
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  Great, you&lsquo;ve sucessfully created your account. You can
                  immediately start creating projects and tasks.
                </p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <Button color="primary" className="w-full">
                    Go to Dashboard
                  </Button>
                </div>
              </Card>

              <Card color="contrast" className="p-4 lg:p-6">
                <div className="mb-5 flex items-center justify-between text-start">
                  <h3 className="font-sans text-lg font-normal text-muted-800 dark:text-muted-50">
                    Members
                  </h3>
                  <IconButton shape="full" color="muted" size="sm">
                    <Icon icon="lucide:more-horizontal" className="h-4 w-4" />
                  </IconButton>
                </div>
                <div className="flex flex-col justify-center font-sans">
                  <div className="flex">
                    <ul className="flex w-full items-center justify-between gap-1">
                      <li className="flex flex-col items-center space-y-1 px-2">
                        <div className="flex items-center justify-center">
                          <a href="#">
                            <Avatar src="/img/avatars/3.svg" size="sm" />
                            <span className="sr-only">Avatar</span>
                          </a>
                        </div>
                        <p className="text-sm font-semibold text-muted-800 dark:text-muted-50">
                          You
                        </p>
                      </li>
                      <li className="flex flex-col items-center space-y-1 px-2">
                        <div className="flex items-center justify-center">
                          <a href="#">
                            <Avatar src="/img/avatars/4.svg" size="sm" />
                            <span className="sr-only">Avatar</span>
                          </a>
                        </div>
                        <p className="text-sm text-muted-400">Emma</p>
                      </li>
                      <li className="flex flex-col items-center space-y-1 px-2">
                        <div className="flex items-center justify-center">
                          <a href="#">
                            <Avatar src="/img/avatars/15.svg" size="sm" />
                            <span className="sr-only">Avatar</span>
                          </a>
                        </div>
                        <p className="text-sm text-muted-400">Josh</p>
                      </li>
                      <li className="flex flex-col items-center space-y-1 px-2">
                        <div className="flex items-center justify-center">
                          <a href="#">
                            <Avatar src="/img/avatars/23.svg" size="sm" />
                            <span className="sr-only">Avatar</span>
                          </a>
                        </div>
                        <p className="text-sm text-muted-400">Michael</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card color="contrast" className="p-6 font-sans lg:p-8">
                <a href="#" className="block h-full w-full">
                  <div className="mb-4 flex items-center gap-2 border-b border-muted-300 pb-4 dark:border-muted-700">
                    <Avatar src="/img/avatars/11.svg" size="md">
                      <div className="absolute -bottom-0.5 -end-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                        <div className="flex h-7 w-7 items-center justify-center">
                          <Icon icon="circle-flags:us" className="h-6 w-6" />
                        </div>
                      </div>
                    </Avatar>

                    <div>
                      <h3 className="text-base font-medium leading-4 text-muted-800 dark:text-white">
                        John Baxter
                      </h3>
                      <p className="text-sm text-muted-400">UI/UX Designer</p>
                    </div>
                  </div>
                  <div className="w-full">
                    <h3 className="mb-4 text-base font-medium leading-tight text-muted-800 dark:text-muted-50">
                      Improve the design of the overall project
                    </h3>
                    <p className="text-xs font-semibold text-primary-500">
                      <span className="flex items-center">
                        <Icon
                          icon="ion:calendar-outline"
                          className="me-2 h-5 w-5"
                        />
                        <span>October 19, 2023</span>
                      </span>
                    </p>
                    <p className="mb-4 mt-2 text-sm text-muted-400">
                      Make sure everything follows the previously made designs
                      and the branding guidelines. Check every element for
                      consistency.
                    </p>
                  </div>
                  <div className="my-2 flex items-center justify-between">
                    <p className="mt-2 text-xs text-muted-400">
                      4/6 tasks completed
                    </p>
                  </div>
                  <Progress value={66} size="xs" />
                </a>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ContentWidgetsUi;
