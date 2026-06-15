import React, { type FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import ActionCard from '@/components/pages/crm/deals/ActionCard';
import DealCard from '@/components/pages/crm/deals/DealCard';
import InfoBlock from '@/components/pages/crm/deals/InfoBlock';
import TabbedTimeline from '@/components/pages/crm/deals/TabbedTimeline';

const Stage: FC<{ title: string; isDone?: boolean }> = ({
  title,
  isDone = false,
}) => (
  <div
    className={`relative flex min-h-[2rem] w-full items-baseline justify-end border-r border-transparent px-4 last:invisible md:border-muted-200 md:dark:border-muted-800`}
  >
    <span className="absolute bottom-0 end-2.5 hidden items-center gap-1 font-sans text-xs font-medium text-muted-800 dark:text-muted-100 md:flex">
      <Icon
        className={`${isDone ? 'inline-block' : 'hidden'}  text-primary-500`}
        icon="lucide:check"
      />
      <small className="text-xs">{title}</small>
    </span>
  </div>
);

const DealDetails = () => {
  return (
    <Layout title="Deal Details" color="muted">
      <main id="deal-wrapper">
        <div className="flex flex-col items-center md:flex-row">
          <Image
            height={50}
            width={50}
            className="shrink-0"
            src="/img/logo/companies/tesla.svg"
            alt="Company logo"
          />
          <div className="ms-3">
            <h3 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Tesla Motors Deal
            </h3>
          </div>
          <div className="mt-5 flex w-full justify-between gap-2 md:ms-auto md:mt-0 md:w-auto md:justify-start">
            <Button color="primary" shadow="primary" className="min-w-[100px]">
              Won
            </Button>
            <Button className="min-w-[100px]">Lost</Button>
          </div>
        </div>
        <div className="relative mt-3 rounded-full border border-muted-200 bg-white p-1.5 dark:border-muted-800 dark:bg-muted-950">
          <div className="rounded-full bg-muted-100 p-[3px] dark:bg-muted-800">
            <progress
              className="block h-2 w-full appearance-none overflow-hidden rounded-full p-0 progress-container:bg-muted-200 progress-bar:rounded-full progress-bar:bg-primary-500 dark:progress-container:bg-muted-800"
              value="35"
              max="100"
            >
              35%
            </progress>
          </div>
          <div className="absolute start-0 top-5 flex w-full px-1.5">
            <Stage title="Prospect" isDone />
            <Stage title="Reached" />
            <Stage title="Qualified" />
            <Stage title="Negociation" />
            <Stage title="End" />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center md:flex-row">
          <div className="flex items-center gap-4">
            <span className="block font-sans text-xl font-medium text-muted-800 dark:text-muted-100">
              $5,800.00
            </span>
            <span className="block font-sans text-sm text-muted-400">
              16 products
            </span>
          </div>
          <div className="mt-2.5 flex w-full items-center gap-3 md:ms-auto md:mt-0 md:w-auto">
            <Image
              src="/img/avatars/12.svg"
              height={30}
              width={38}
              className="rounded-full"
              alt="Owner photo"
            />
            <div className="font-sans">
              <span className="block text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                Helen Miller
              </span>
              <span className="block text-sm text-muted-400">Deal owner</span>
            </div>

            <DropdownAction orientation="end">
              <ActionItem
                icon="ph:pencil-duotone"
                text="Edit"
                subtext="Edit this deal"
              />
              <ActionItem
                icon="ph:lock-duotone"
                text="Lock"
                subtext="Lock this deal"
              />
              <ActionItem
                icon="ph:bell-simple-duotone"
                text="Subscribe"
                subtext="Enable notifications"
              />
              <ActionItem
                icon="ph:users-three-duotone"
                text="Invite"
                subtext="Invite people"
              />
              <ActionItem
                icon="ph:trash-duotone"
                text="Delete"
                subtext="Delete this deal"
              />
            </DropdownAction>
          </div>
        </div>

        <div className="mt-5 pb-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col gap-6 md:col-span-1">
              <DealCard isToggle title="Details">
                <div className="relative">
                  <span className="block text-sm  font-medium text-muted-800 dark:text-muted-100">
                    What do you know about this deal?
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

              <DealCard isToggle title="Contact">
                <div className="flex items-center gap-3">
                  <Image
                    className="rounded-full"
                    src="/img/avatars/15.svg"
                    height={32}
                    width={32}
                    alt="Deal image"
                  />
                  <div className="font-sans">
                    <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                      Josh Cartwright
                    </span>
                    <span className="block text-xs text-muted-400">
                      Tesla Motors
                    </span>
                  </div>
                </div>{' '}
                <InfoBlock
                  icon="ph:suitcase-duotone"
                  label="Job Title"
                  value="CEO"
                />
                <InfoBlock
                  icon="ph:phone-duotone"
                  label="Phone"
                  value="+1 555-321-28"
                />
                <InfoBlock
                  icon="ph:envelope-duotone"
                  label="Email"
                  value="josh@tesla.com"
                />
                <InfoBlock
                  isAdd
                  icon="ph:plus-circle-duotone"
                  label="Add"
                  value="Add additional details"
                />
              </DealCard>

              <DealCard isToggle title="Organization">
                <div className="flex items-center gap-3">
                  <Image
                    className="rounded-full"
                    src="/img/logo/companies/tesla.svg"
                    height={32}
                    width={32}
                    alt="Company logo"
                  />
                  <div className="font-sans">
                    <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                      Tesla Motors
                    </span>
                    <span className="block text-xs text-muted-400">
                      Automobile
                    </span>
                  </div>
                </div>
                <InfoBlock
                  icon="ph:buildings-duotone"
                  label="Status"
                  value="Prospect"
                />

                <InfoBlock
                  icon="ph:phone-duotone"
                  label="Phone"
                  value="+1 555-321-28"
                />

                <InfoBlock
                  icon="ph:envelope-duotone"
                  label="Email"
                  value="hello@tesla.com"
                />

                <InfoBlock
                  isAdd
                  icon="ph:plus-circle-duotone"
                  label="Add"
                  value="Add additional details"
                />
              </DealCard>
            </div>

            <div className="md:col-span-2">
              <ActionCard />

              <div className="mb-8 mt-5 flex items-center justify-center">
                <span className="block min-w-[110px] rounded-full bg-muted-200 px-4 py-2 text-center font-sans text-sm font-medium text-muted-800 dark:bg-muted-800 dark:text-muted-100">
                  Scheduled
                </span>
              </div>

              <div className="relative">
                <ul>
                  <li className="relative flex items-center gap-5 after:absolute after:start-[19px] after:top-1/2 after:h-[300px] after:w-[1.6px] after:bg-muted-200 after:content-[''] dark:after:bg-muted-800">
                    <div className="relative z-[1] flex h-10 w-10 items-center justify-center rounded-full border border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950">
                      <Icon
                        icon="ph:users-three-duotone"
                        className="h-4 w-4 text-primary-500"
                      />
                    </div>
                    <div className="relative flex-1 overflow-hidden rounded-lg border border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950">
                      <div className="p-6">
                        <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                          Meeting with Josh
                        </h3>
                        <div className="flex items-center">
                          <div className="flex items-center">
                            <span className="block text-xs text-muted-400">
                              Tomorrow at 03:00pm, meeting room B
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center">
                          <div className="flex items-center gap-2">
                            <Image
                              height={26}
                              width={26}
                              className="rounded-full"
                              src="/img/avatars/12.svg"
                              alt="user photo"
                            />
                            <span className="block text-xs text-muted-400">
                              3 hours ago
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="border border-muted-200 bg-muted-100 px-5 py-4 dark:border-muted-800 dark:bg-muted-900/60">
                        <p className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                          Discuss the upcoming marketing campaign
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mb-8 mt-5 flex items-center justify-center">
                <span className="block min-w-[110px] rounded-full bg-muted-200 px-4 py-2 text-center font-sans text-sm font-medium text-muted-800 dark:bg-muted-800 dark:text-muted-100">
                  History
                </span>
              </div>
              <TabbedTimeline />
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default DealDetails;
