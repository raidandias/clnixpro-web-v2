import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import ListWidgetItem from '@/components/widgets/ListWidgetItem';
import TicketsTable from '@/components/widgets/TicketsTable';

import { apexPieChartOptions } from '@/data/charts/support/apexChartSupportPie';
import { apexSupportBarChartOptions } from '@/data/charts/support/apexChartSupportBar';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexPieChartOptions;
const { series: barSeries, ...barOptions } = apexSupportBarChartOptions;

const SupportDashboard = () => {
  return (
    <Layout title="Support Dashboard" color="muted">
      <main id="support-dashboard">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Card shape="smooth" color="contrast" className="p-6 font-sans">
                  <h3 className="text-center text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                    Waiting Time
                  </h3>
                  <div className="relative min-h-[200px]">
                    <div className="absolute end-0 start-0 top-1/2 z-[5] mx-auto flex h-[90px] w-[90px] min-w-[90px] -translate-y-1/2 items-center justify-center">
                      <span className="relative top-0 block text-[2.6rem] font-semibold text-muted-100 [text-shadow:1px_1px_16px_rgba(150,150,150,1)]">
                        12
                      </span>
                    </div>
                    <span
                      id="support-pie"
                      className="absolute end-0 start-0 top-1/2 mx-auto block h-[90px] min-h-[107px] w-[90px] min-w-[90px] -translate-y-1/2 [&_.apexcharts-canvas]:!-start-[34px] [&_.apexcharts-canvas]:top-px"
                    >
                      <Chart
                        type="pie"
                        series={series}
                        options={options}
                        height={options.chart?.height}
                        width={options.chart?.width}
                      />
                    </span>
                    <div
                      id="mainCircle"
                      className="relative top-10 mx-auto h-[120px] w-[120px] rounded-full border-[12px] border-muted-400 dark:border-muted-700"
                    >
                      <div
                        id="button-one-basis"
                        className="absolute -top-[22px] start-[41px] h-[7px] w-4 bg-muted-400 dark:bg-muted-700"
                      >
                        <div
                          id="button-one"
                          className="absolute -start-1.5 -top-3 h-2.5 w-7 rounded-t-lg bg-muted-400 dark:bg-muted-700"
                        ></div>
                      </div>
                      <div
                        id="button-two-basis"
                        className="absolute -start-[9px] top-0 h-[7px] w-[14px] -rotate-[48deg] bg-muted-400 dark:bg-muted-700"
                      >
                        <div
                          id="button-two"
                          className="absolute -start-1 -top-2.5 h-2 w-[22px] rounded-t-lg bg-muted-400 dark:bg-muted-700"
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <p className="text-base font-normal text-muted-800 dark:text-muted-100">
                      Waiting time: 12 minutes
                    </p>
                    <p className="mx-auto max-w-[240px] text-xs text-muted-400">
                      The average wait time for the support team is about 26
                      minutes.
                    </p>
                    <Link
                      href="#"
                      className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                    >
                      <span>View Reports</span>
                      <Icon
                        icon="lucide:arrow-right"
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </Card>
              </div>
              <div>
                <Card shape="smooth" color="contrast" className="p-6 font-sans">
                  <h3 className="text-center text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                    Assigned
                  </h3>
                  <div className="relative mx-auto mb-[30px] flex h-[170px] w-[200px]">
                    <div className="relative h-full w-1/2 max-w-[100px]">
                      {Array.from({ length: 5 }, (v, index) => index).map(
                        (item) => (
                          <div
                            key={item}
                            style={{
                              bottom: `${3 * item}px`,
                            }}
                            className="absolute end-1.5 mx-auto h-2.5 w-[50px] -skew-x-[45deg] rounded-sm odd:bg-primary-500 even:bg-white dark:even:bg-muted-950"
                            data-step={item}
                          ></div>
                        ),
                      )}
                    </div>
                    <div className="relative h-full w-1/2 max-w-[100px]">
                      {Array.from({ length: 41 }, (v, index) => index).map(
                        (item) => (
                          <div
                            key={item}
                            style={{
                              bottom: `${3 * item}px`,
                            }}
                            className="absolute start-1.5 mx-auto h-2.5 w-[50px] -skew-x-[45deg] rounded-sm odd:bg-muted-300 even:bg-white dark:odd:bg-muted-700 dark:even:bg-muted-950"
                            data-step={item}
                          ></div>
                        ),
                      )}
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <p className="text-base font-normal text-muted-800 dark:text-muted-100">
                      32 of 254 tickets assigned
                    </p>
                    <p className="mx-auto max-w-[240px] text-xs text-muted-400">
                      The average number of daily tickets assigned to you is
                      around 21 / day.
                    </p>
                    <Link
                      href="#"
                      className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                    >
                      <span>View Reports</span>
                      <Icon
                        icon="lucide:arrow-right"
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </Card>
              </div>
              <div>
                <Card shape="smooth" color="contrast" className="p-6 font-sans">
                  <h3 className="text-center text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                    Escalation
                  </h3>

                  <div className="mx-auto flex h-[200px] w-[200px] items-center justify-center">
                    <Image
                      height={100}
                      width={100}
                      src="/img/icons/support-bubbles.svg"
                      alt="Bubble icon"
                    />
                  </div>
                  <div className="space-y-2 text-center">
                    <p className="text-base font-normal text-muted-800 dark:text-muted-100">
                      0 tickets escalated
                    </p>
                    <p className="mx-auto max-w-[240px] text-xs text-muted-400">
                      There is currently a total of 52 escalated tickets that
                      have been found.
                    </p>
                    <Link
                      href="#"
                      className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                    >
                      <span>View Reports</span>
                      <Icon
                        icon="lucide:arrow-right"
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </Card>
              </div>
              <div>
                <Card shape="smooth" color="contrast" className="p-6 font-sans">
                  <h3 className="text-center text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                    Channels
                  </h3>
                  <div className="relative mx-auto mb-3 flex items-center px-4">
                    <div className="relative top-4 flex h-[52px] flex-shrink flex-grow items-center justify-center">
                      <Icon
                        height={16}
                        icon="mdi:email"
                        className="relative start-1 h-4 w-4 text-primary-500 opacity-50"
                      />
                    </div>
                    <div className="channel-icon relative top-4 flex h-[52px] flex-shrink flex-grow items-center justify-center">
                      <Icon
                        height={16}
                        icon="fa:phone"
                        className="relative start-1 h-4 w-4 -rotate-90 text-primary-500 opacity-50"
                      />
                    </div>
                    <div className="channel-icon relative top-4 flex h-[52px] flex-shrink flex-grow items-center justify-center">
                      <Icon
                        height={16}
                        icon="fa:twitter"
                        className="relative start-1 h-4 w-4 text-primary-500 opacity-50"
                      />
                    </div>
                    <div className="channel-icon relative top-4 flex h-[52px] flex-shrink flex-grow items-center justify-center">
                      <Icon
                        height={16}
                        icon="fa-facebook-f"
                        className="relative start-1 h-4 w-4 text-primary-500 opacity-50"
                      />
                    </div>
                  </div>
                  <div id="support-bar">
                    <Chart
                      type="bar"
                      series={barSeries}
                      options={barOptions}
                      height={barOptions.chart?.height}
                      width={barOptions.chart?.width}
                    />
                  </div>
                </Card>
              </div>
            </div>
          </div>
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 ltablet:col-span-4">
            <Card shape="smooth" color="contrast" className="p-6 font-sans">
              <h3 className="mb-8 text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                My Team
              </h3>

              <div className="user-list flex flex-col gap-5 ">
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="Elsa Walker"
                  text="Lvl 3 support"
                  avatar="/img/avatars/9.svg"
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="Mike Delano"
                  text="Lvl 3 support"
                  avatar="/img/avatars/13.svg"
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="ClarkSmith"
                  text="Lvl 2 support"
                  avatar="/img/avatars/3.svg"
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="Craig Daniels"
                  text="Lvl 2 support"
                  avatar={<Avatar size="xs" text="C" color="success" />}
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="Melany Wright"
                  text="Lvl 1 support"
                  avatar="/img/avatars/25.svg"
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="John Baxter"
                  text="Lvl 1 support"
                  avatar="/img/avatars/8.svg"
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
                <ListWidgetItem
                  className="!py-0"
                  href="#"
                  title="Clarissa Miller"
                  text="Lvl 1 support"
                  avatar="/img/avatars/5.svg"
                  itemAction={
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:chat-circle-dots-duotone"
                        text="Message"
                        subtext="Send a message"
                      />
                      <ActionItem
                        icon="ph:user-circle-duotone"
                        text="Profile"
                        subtext="View profile details"
                      />
                      <ActionItem
                        icon="ph:ticket-duotone"
                        text="Tickets"
                        subtext="View assigned tickets"
                      />
                    </DropdownAction>
                  }
                />
              </div>
            </Card>

            <Card shape="smooth" color="contrast" className="p-6 font-sans">
              <h3 className="mb-8 text-base font-medium text-muted-800 dark:text-muted-100">
                Resources
              </h3>

              <Link href="#" className="mb-4 block">
                <h3 className="text-sm text-primary-500">Documentation</h3>
                <p className="text-xs text-muted-400">
                  Technical overviews, how-tos and tutorials, release notes and
                  support material.
                </p>
              </Link>

              <Link href="#" className="mb-4 block">
                <h3 className="text-sm text-primary-500">FAQs</h3>
                <p className="text-xs text-muted-400">
                  DevOps and development guidelines to help you get started
                  fast.
                </p>
              </Link>
            </Card>
          </div>

          <div className="col-span-12">
            <TicketsTable perPage={10} />
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default SupportDashboard;
