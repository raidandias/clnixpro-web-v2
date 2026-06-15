import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Logo from '@/components/vector/Logo';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import DealCard from '@/components/pages/crm/deals/DealCard';
import InfoBlock from '@/components/pages/crm/deals/InfoBlock';

const NETWORK_TAB = 'network-tab';
const EVENTS_TAB = 'events-tab';
const CALLS_TAB = 'calls-tab';

const ContactDetails = () => {
  const [activeActionTab, setActiveActionTab] = useState(CALLS_TAB);

  return (
    <Layout title="Contact Details" color="muted">
      <main className="mx-auto max-w-6xl">
        <div className="relative">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex grow items-center">
              <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
                Contact details
              </h2>
            </div>
            <div className="flex items-center justify-end">
              <Button color="default">Edit Contact</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 ltablet:col-span-4">
            <Card shape="smooth" color="contrast" className="p-8">
              <div className="inner flex h-full w-full items-center justify-center">
                <div className="contact-block w-full text-center">
                  <div className="avatar-wrapper mx-auto mb-4 flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-muted-200 dark:border-muted-800">
                    <Image
                      height={90}
                      width={90}
                      className="rounded-full"
                      src="/img/avatars/15.svg"
                      alt="Contact photo"
                    />
                  </div>
                  <div className="font-sans leading-tight">
                    <div className="contact-name text-base font-medium text-muted-800 dark:text-muted-100">
                      Josh Meyers
                    </div>
                    <div className="text-sm text-muted-400">Xpulse Inc.</div>
                  </div>
                  <div className="mx-auto mt-8 flex max-w-md items-center justify-between">
                    <div className="text-center font-sans">
                      <span className="block text-xs font-medium uppercase text-muted-400">
                        Deals
                      </span>
                      <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                        24
                      </span>
                    </div>
                    <div className="text-center font-sans">
                      <span className="block text-xs font-medium uppercase text-muted-400">
                        Won
                      </span>
                      <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                        17
                      </span>
                    </div>
                    <div className="text-center font-sans">
                      <span className="block text-xs font-medium uppercase text-muted-400">
                        Lost
                      </span>
                      <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                        7
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <DealCard isToggle title="Company">
              <div className="flex items-center gap-3">
                <Logo className="h-6 w-6 max-w-[1.5rem] text-primary-500" />
                <div className="font-sans">
                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                    Xpulse Inc
                  </span>
                  <span className="block text-xs text-muted-400">
                    Software company
                  </span>
                </div>
              </div>{' '}
              <InfoBlock
                icon="ph:suitcase-duotone"
                label="Job Title"
                value="Software Engineer"
              />
              <InfoBlock
                icon="ph:phone-duotone"
                label="Phone"
                value="+1 555-321-28"
              />
              <InfoBlock
                icon="ph:envelope-duotone"
                label="Email"
                value="clark@xpulse.com"
              />
              <InfoBlock
                isAdd
                icon="ph:plus-circle-duotone"
                label="Add"
                value="Add additional details"
              />
            </DealCard>

            <DealCard isToggle title="Details">
              <div className="relative">
                <span className="block text-sm  font-medium text-muted-800 dark:text-muted-100">
                  What do you know about this contact?
                </span>
                <Link
                  href="#"
                  className="mt-2 flex items-center gap-1 text-sm text-muted-400 underline-offset-4 transition-all duration-300 hover:text-primary-500 hover:underline"
                >
                  <Icon icon="lucide:plus" />
                  <span className="block">Add more details</span>
                </Link>
              </div>
            </DealCard>
          </div>

          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <Card shape="smooth" color="contrast" className="p-6 md:p-10">
              <div className="relative">
                <div className="mb-10 flex items-stretch justify-between overflow-x-auto overflow-y-hidden whitespace-nowrap">
                  <ul className="flex w-full items-center  ">
                    <li
                      className="block cursor-pointer "
                      onClick={() => setActiveActionTab(CALLS_TAB)}
                    >
                      <a
                        className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                          activeActionTab === CALLS_TAB
                            ? 'border-primary-500 font-normal text-primary-500'
                            : 'border-transparent text-muted-400'
                        } `}
                      >
                        Calls
                      </a>
                    </li>
                    <li
                      className="block cursor-pointer "
                      onClick={() => setActiveActionTab(NETWORK_TAB)}
                    >
                      <a
                        className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                          activeActionTab === NETWORK_TAB
                            ? 'border-primary-500 font-normal text-primary-500'
                            : 'border-transparent text-muted-400'
                        } `}
                      >
                        Network
                      </a>
                    </li>
                    <li
                      className="block cursor-pointer "
                      onClick={() => setActiveActionTab(EVENTS_TAB)}
                    >
                      <a
                        className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                          activeActionTab === EVENTS_TAB
                            ? 'border-primary-500 font-normal text-primary-500'
                            : 'border-transparent text-muted-400'
                        } `}
                      >
                        Agenda
                      </a>
                    </li>
                  </ul>
                </div>
                {activeActionTab === NETWORK_TAB && (
                  <div className="relative">
                    <div className="space-y-16">
                      <div>
                        <div className="mb-4 space-y-1">
                          <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                            Persons
                          </div>
                          <div className="max-w-md text-sm text-muted-400">
                            Real people who are connected to this contact
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar size="xs" src="/img/avatars/2.svg" />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Maya Piretti
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Software Engineer
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar size="xs" src="/img/avatars/10.svg" />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Kendra Wilson
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Sales Manager
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar size="xs" src="/img/avatars/24.svg" />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Anna Lopez
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    HR Manager
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar size="xs" src="/img/avatars/1.svg" />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Mike Wallace
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Software Engineer
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar size="xs" src="/img/avatars/20.svg" />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Howard Stern
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Software Engineer
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                        </div>
                      </div>
                      <div>
                        <div className="mb-4 space-y-1">
                          <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                            Companies
                          </div>
                          <div className="max-w-md text-sm text-muted-400">
                            Businesses and companies who are connected to this
                            contact
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar
                                  size="xs"
                                  src="/img/logo/companies/amazon.svg"
                                />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Amazon
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Ecommerce
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar
                                  size="xs"
                                  src="/img/logo/companies/airbnb.svg"
                                />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Airbnb
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Rentals & Experiences
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar
                                  size="xs"
                                  src="/img/logo/companies/atlassian.svg"
                                />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Atlassian
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Software company
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar
                                  size="xs"
                                  src="/img/logo/companies/google.svg"
                                />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Google
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Web consortium
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar
                                  size="xs"
                                  src="/img/logo/companies/gitlab.svg"
                                />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    Gitlab
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Software company
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                          <Link href="#">
                            <Card
                              shape="smooth"
                              color="contrast"
                              className="p-4 hover:border-primary-500"
                            >
                              <div className="flex items-center gap-2">
                                <Avatar
                                  size="xs"
                                  src="/img/logo/companies/hm.svg"
                                />
                                <div className="font-sans">
                                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                                    H&M
                                  </span>
                                  <span className="block text-xs text-muted-400">
                                    Clothing & Retail
                                  </span>
                                </div>
                                <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800">
                                  <Icon
                                    icon="lucide:more-horizontal"
                                    className="h-4 w-4"
                                  />
                                </div>
                              </div>
                            </Card>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {activeActionTab === EVENTS_TAB && (
                  <div className="relative">
                    <div className="lex">
                      <div className="flex-shrink flex-grow">
                        <div className="relative flex items-center gap-2 border-b border-muted-200 py-4 dark:border-muted-800">
                          <Icon
                            icon="ion:calendar-outline"
                            className="hidden h-8 w-8 text-muted-400 dark:text-muted-700 md:block"
                          />
                          <div className="relative w-10 text-center leading-none">
                            <span className="muted-800 block text-xl font-light dark:text-muted-100">
                              18
                            </span>
                            <span className="relative block text-xs uppercase text-muted-400">
                              Oct
                            </span>
                          </div>
                          <div className="leading-normal">
                            <span className="muted-800 text-base font-normal dark:text-muted-100">
                              Presentation of our latest release.
                            </span>
                            <span className="flex items-center text-sm">
                              <span className="font-normal text-muted-400">
                                <span>Customer&lsquo;s Office</span>
                              </span>
                              <span className="px-1 font-normal text-muted-400">
                                ·
                              </span>
                              <span className="font-normal text-muted-400">
                                <span>10:30am</span>
                              </span>
                            </span>
                          </div>
                          <DropdownAction
                            orientation="end"
                            className="ms-auto hidden md:block"
                          >
                            <ActionItem
                              icon="ion:calendar-outline"
                              text="View"
                              subtext="View event details"
                            />
                            <ActionItem
                              icon="ph:pencil-duotone"
                              text="Edit"
                              subtext="Edit event details"
                            />
                            <ActionItem
                              icon="ph:circles-three-plus-duotone"
                              text="Share"
                              subtext="Share with other people"
                            />
                          </DropdownAction>
                        </div>

                        <div className="relative flex items-center gap-2 border-b border-muted-200 py-4 dark:border-muted-800">
                          <Icon
                            icon="ion:calendar-outline"
                            className="hidden h-8 w-8 text-muted-400 dark:text-muted-700 md:block"
                          />
                          <div className="relative w-10 text-center leading-none">
                            <span className="muted-800 block text-xl font-light dark:text-muted-100">
                              16
                            </span>
                            <span className="relative block text-xs uppercase text-muted-400">
                              Oct
                            </span>
                          </div>
                          <div className="leading-normal">
                            <span className="muted-800 text-base font-normal dark:text-muted-100">
                              Team project review Phase 2
                            </span>
                            <span className="flex items-center text-sm">
                              <span className="font-normal text-muted-400">
                                <span>Meeting room B</span>
                              </span>
                              <span className="px-1 font-normal text-muted-400">
                                ·
                              </span>
                              <span className="font-normal text-muted-400">
                                <span>11:30am</span>
                              </span>
                            </span>
                          </div>
                          <DropdownAction
                            orientation="end"
                            className="ms-auto hidden md:block"
                          >
                            <ActionItem
                              icon="ion:calendar-outline"
                              text="View"
                              subtext="View event details"
                            />
                            <ActionItem
                              icon="ph:pencil-duotone"
                              text="Edit"
                              subtext="Edit event details"
                            />
                            <ActionItem
                              icon="ph:circles-three-plus-duotone"
                              text="Share"
                              subtext="Share with other people"
                            />
                          </DropdownAction>
                        </div>

                        <div className="relative flex items-center gap-2 border-b border-muted-200 py-4 dark:border-muted-800">
                          <Icon
                            icon="ion:calendar-outline"
                            className="hidden h-8 w-8 text-muted-400 dark:text-muted-700 md:block"
                          />
                          <div className="relative w-10 text-center leading-none">
                            <span className="muted-800 block text-xl font-light dark:text-muted-100">
                              12
                            </span>
                            <span className="relative block text-xs uppercase text-muted-400">
                              Oct
                            </span>
                          </div>
                          <div className="leading-normal">
                            <span className="muted-800 text-base font-normal dark:text-muted-100">
                              Product sketches presentation
                            </span>
                            <span className="flex items-center text-sm">
                              <span className="font-normal text-muted-400">
                                <span>Meeting room C</span>
                              </span>
                              <span className="px-1 font-normal text-muted-400">
                                ·
                              </span>
                              <span className="font-normal text-muted-400">
                                <span>9:30am</span>
                              </span>
                            </span>
                          </div>
                          <DropdownAction
                            orientation="end"
                            className="ms-auto hidden md:block"
                          >
                            <ActionItem
                              icon="ion:calendar-outline"
                              text="View"
                              subtext="View event details"
                            />
                            <ActionItem
                              icon="ph:pencil-duotone"
                              text="Edit"
                              subtext="Edit event details"
                            />
                            <ActionItem
                              icon="ph:circles-three-plus-duotone"
                              text="Share"
                              subtext="Share with other people"
                            />
                          </DropdownAction>
                        </div>

                        <div className="relative flex items-center gap-2 border-b border-muted-200 py-4 dark:border-muted-800">
                          <Icon
                            icon="ion:calendar-outline"
                            className="hidden h-8 w-8 text-muted-400 dark:text-muted-700 md:block"
                          />
                          <div className="relative w-10 text-center leading-none">
                            <span className="muted-800 block text-xl font-light dark:text-muted-100">
                              09
                            </span>
                            <span className="relative block text-xs uppercase text-muted-400">
                              Oct
                            </span>
                          </div>
                          <div className="leading-normal">
                            <span className="muted-800 text-base font-normal dark:text-muted-100">
                              Party for William&lsquo;s retirement
                            </span>
                            <span className="flex items-center text-sm">
                              <span className="font-normal text-muted-400">
                                <span>Great Hall</span>
                              </span>
                              <span className="px-1 font-normal text-muted-400">
                                ·
                              </span>
                              <span className="font-normal text-muted-400">
                                <span>5:30pm</span>
                              </span>
                            </span>
                          </div>
                          <DropdownAction
                            orientation="end"
                            className="ms-auto hidden md:block"
                          >
                            <ActionItem
                              icon="ion:calendar-outline"
                              text="View"
                              subtext="View event details"
                            />
                            <ActionItem
                              icon="ph:pencil-duotone"
                              text="Edit"
                              subtext="Edit event details"
                            />
                            <ActionItem
                              icon="ph:circles-three-plus-duotone"
                              text="Share"
                              subtext="Share with other people"
                            />
                          </DropdownAction>
                        </div>

                        <div className="relative flex items-center gap-2 border-b border-muted-200 py-4 dark:border-muted-800">
                          <Icon
                            icon="ion:calendar-clear-outline"
                            className="hidden h-8 w-8 text-muted-400 dark:text-muted-700 md:block"
                          />
                          <div className="relative w-10 text-center leading-none">
                            <span className="muted-800 block text-xl font-light dark:text-muted-100">
                              05
                            </span>
                            <span className="relative block text-xs uppercase text-muted-400">
                              Oct
                            </span>
                          </div>
                          <div className="leading-normal">
                            <span className="muted-800 text-base font-normal dark:text-muted-100">
                              Planning for next sprint
                            </span>
                            <span className="flex items-center text-sm">
                              <span className="font-normal text-muted-400">
                                <span>Meeting room A</span>
                              </span>
                              <span className="px-1 font-normal text-muted-400">
                                ·
                              </span>
                              <span className="font-normal text-muted-400">
                                <span>2:30pm</span>
                              </span>
                            </span>
                          </div>
                          <DropdownAction
                            orientation="end"
                            className="ms-auto hidden md:block"
                          >
                            <ActionItem
                              icon="ion:calendar-outline"
                              text="View"
                              subtext="View event details"
                            />
                            <ActionItem
                              icon="ph:pencil-duotone"
                              text="Edit"
                              subtext="Edit event details"
                            />
                            <ActionItem
                              icon="ph:circles-three-plus-duotone"
                              text="Share"
                              subtext="Share with other people"
                            />
                          </DropdownAction>
                        </div>

                        <div className="relative flex items-center gap-2 border-b border-muted-200 py-4 dark:border-muted-800">
                          <Icon
                            icon="ion:calendar-clear-outline"
                            className="hidden h-8 w-8 text-muted-400 dark:text-muted-700 md:block"
                          />
                          <div className="relative w-10 text-center leading-none">
                            <span className="muted-800 block text-xl font-light dark:text-muted-100">
                              03
                            </span>
                            <span className="relative block text-xs uppercase text-muted-400">
                              Oct
                            </span>
                          </div>
                          <div className="leading-normal">
                            <span className="muted-800 text-base font-normal dark:text-muted-100">
                              Phase 3 customer demo
                            </span>
                            <span className="flex items-center text-sm">
                              <span className="font-normal text-muted-400">
                                <span>Meeting room D</span>
                              </span>
                              <span className="px-1 font-normal text-muted-400">
                                ·
                              </span>
                              <span className="font-normal text-muted-400">
                                <span>10:30am</span>
                              </span>
                            </span>
                          </div>
                          <DropdownAction
                            orientation="end"
                            className="ms-auto hidden md:block"
                          >
                            <ActionItem
                              icon="ion:calendar-outline"
                              text="View"
                              subtext="View event details"
                            />
                            <ActionItem
                              icon="ph:pencil-duotone"
                              text="Edit"
                              subtext="Edit event details"
                            />
                            <ActionItem
                              icon="ph:circles-three-plus-duotone"
                              text="Share"
                              subtext="Share with other people"
                            />
                          </DropdownAction>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {activeActionTab === CALLS_TAB && (
                  <div className="relative space-y-6">
                    <div className="rounded-lg border border-muted-200 bg-white p-6 dark:border-muted-800 dark:bg-muted-900/60 md:p-8">
                      <div className="relative">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center md:gap-0">
                          <span className="flex items-center text-primary-500">
                            <Icon
                              height={24}
                              width={24}
                              icon="ph:phone-call-duotone"
                            />
                            <small className="mx-2.5 text-base font-normal">
                              Mar 18, 2022
                            </small>
                          </span>
                          <div className="flex items-center">
                            <div className="flex items-center">
                              <Avatar
                                overlaps
                                size="xs"
                                src="/img/avatars/24.svg"
                                alt="user photo"
                              />

                              <Avatar
                                overlaps
                                size="xs"
                                src="/img/avatars/10.svg"
                                alt="user photo"
                              />

                              <Avatar
                                overlaps
                                size="xs"
                                src="/img/avatars/25.svg"
                                alt="user photo"
                              />
                              <Avatar overlaps size="xs" text="+2" />
                            </div>
                          </div>
                        </div>
                        <div className="pb-4 pt-2.5 font-sans">
                          <div className="flex flex-col py-4 md:flex-row md:gap-8">
                            <div className="mb-2.5">
                              <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                                Called at
                              </div>
                              <div className="text-sm text-muted-400">
                                10:23 am
                              </div>
                            </div>
                            <div className="mb-2.5">
                              <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                                Call Type
                              </div>
                              <div className="text-sm text-muted-400">
                                Outgoing call
                              </div>
                            </div>
                            <div className="mb-2.5">
                              <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                                Call Duration
                              </div>
                              <div className="text-sm text-muted-400">
                                15 minutes
                              </div>
                            </div>
                          </div>

                          <div className="mb-2.5 space-y-2">
                            <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                              Conversation abstract
                            </div>
                            <div className="max-w-md text-sm text-muted-400">
                              Lorem ipsum dolor sit amet, cu ius oratio appareat
                              partiendo. Solet civibus nam te. Eu vel veri
                              putent. Et suas reprimique adversarium duo, ex vel
                              ridens graecis. Mel ipsum oratio voluptatum et.
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <div className="flex w-full items-center gap-2  md:w-auto md:flex-wrap">
                            <Button>Edit Log</Button>
                            <Button>Remove</Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-muted-200 bg-white p-6 dark:border-muted-800 dark:bg-muted-900/60 md:p-8">
                      <div className="relative">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center md:gap-0">
                          <span className="flex items-center text-primary-500">
                            <Icon
                              height={24}
                              width={24}
                              icon="ph:phone-call-duotone"
                            />
                            <small className="mx-2.5 text-base font-normal">
                              Mar 12, 2022
                            </small>
                          </span>
                          <div className="flex items-center">
                            <div className="avatars flex items-center">
                              <Avatar
                                overlaps
                                size="xs"
                                src="/img/avatars/11.svg"
                                alt="user photo"
                              />

                              <Avatar
                                overlaps
                                size="xs"
                                src="/img/avatars/20.svg"
                                alt="user photo"
                              />

                              <Avatar
                                overlaps
                                size="xs"
                                src="/img/avatars/24.svg"
                                alt="user photo"
                              />
                              <Avatar overlaps size="xs" text="+4" />
                            </div>
                          </div>
                        </div>
                        <div className="pb-4 pt-2.5 font-sans">
                          <div className="flex flex-col py-4 md:flex-row md:gap-8">
                            <div className="mb-2.5">
                              <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                                Called at
                              </div>
                              <div className="text-sm text-muted-400">
                                9:12 am
                              </div>
                            </div>
                            <div className="mb-2.5">
                              <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                                Call Type
                              </div>
                              <div className="text-sm text-muted-400">
                                Outgoing call
                              </div>
                            </div>
                            <div className="mb-2.5">
                              <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                                Call Duration
                              </div>
                              <div className="text-sm text-muted-400">
                                7 minutes
                              </div>
                            </div>
                          </div>

                          <div className="mb-2.5 space-y-2">
                            <div className="text-xs font-medium uppercase text-muted-800 dark:text-muted-100">
                              Conversation abstract
                            </div>
                            <div className="max-w-md text-sm text-muted-400">
                              Lorem ipsum dolor sit amet, cu ius oratio appareat
                              partiendo. Solet civibus nam te. Eu vel veri
                              putent. Et suas reprimique adversarium duo, ex vel
                              ridens graecis. Mel ipsum oratio voluptatum et.
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <div className="flex w-full items-center gap-2  md:w-auto md:flex-wrap">
                            <Button>Edit Log</Button>
                            <Button>Remove</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ContactDetails;
