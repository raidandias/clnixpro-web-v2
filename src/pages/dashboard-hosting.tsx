import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Progress from '@/components/elements/base/progress/Progress';

import Logo from '@/components/vector/Logo';
import CircleChartWidget from '@/components/widgets/CircleChartWidget';
import ResourceCard from '@/components/pages/hosting/ResourceCard';

const RESOURCES_TAB = 'resources';
const ACTIVITY_TAB = 'activity';

const HostingDashboard = () => {
  const [headerActive, setHeaderActive] = useState(true);
  const [activeTab, setActiveTab] = useState(RESOURCES_TAB);
  return (
    <Layout title="Hosting Dashboard" color="muted">
      <main id="hosting-dashboard">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <div
              className={`relative mb-8 flex-col items-center gap-4 rounded-[.85rem] border-2 border-primary-500 bg-primary-500/10 p-5 md:flex-row md:gap-0 ${
                headerActive ? 'flex' : 'hidden'
              }`}
            >
              <Image
                width={210}
                height={178}
                className="block"
                src="/img/illustrations/hosting-1.svg"
                alt="illustration"
              />
              <div className="text-center font-sans md:ms-3 md:text-start">
                <h3 className="mb-2 text-xl font-medium leading-tight text-muted-800 dark:text-muted-100">
                  Collaboration got easier
                </h3>
                <p className="mb-2 text-sm text-muted-500">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Proclivi currit oratio. Ita multa dicunt, quae.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pb-2 md:justify-start">
                  <ButtonLink href="#" color="primary" shape="smooth">
                    Invite Members
                  </ButtonLink>
                  <ButtonLink
                    href="#"
                    color="primary"
                    variant="outlined"
                    shape="smooth"
                  >
                    Manage Team
                  </ButtonLink>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHeaderActive(false)}
                className="absolute end-4 top-4 mx-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-none"
              >
                <Icon
                  height={20}
                  width={20}
                  icon="lucide:x"
                  className="text-primary-500"
                />
              </button>
            </div>
            <div className="mb-6 flex flex-col md:flex-row md:items-center">
              <div className="h-9 w-9 text-primary-500">
                <Logo />
              </div>
              <div className="py-4 font-sans sm:ms-3 sm:py-0">
                <h3 className="text-tight text-xl font-medium text-muted-800 dark:text-muted-100">
                  Xpulse App
                </h3>
                <p className="text-xs text-muted-400">
                  Project group · 2 running servers
                </p>
              </div>
              <div className="action sm:ms-auto">
                <Button shape="smooth" color="default">
                  <span>Move Resources</span>
                  <Icon icon="lucide:arrow-right" className="ms-2" />
                </Button>
              </div>
            </div>

            <div className="w-full">
              <div className="mb-6 flex items-stretch justify-between overflow-x-auto whitespace-nowrap">
                <ul className="flex flex-grow items-center  border-b border-muted-200 dark:border-muted-800">
                  <li
                    onClick={() => setActiveTab(RESOURCES_TAB)}
                    className={`block ${activeTab === RESOURCES_TAB ? '' : ''}`}
                  >
                    <a
                      className={`-mb-px flex cursor-pointer items-center justify-center border-b-[3px] px-4 py-2 no-underline ${
                        activeTab === RESOURCES_TAB
                          ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                          : 'border-transparent text-muted-400'
                      }`}
                    >
                      Resources
                    </a>
                  </li>

                  <li
                    onClick={() => setActiveTab(ACTIVITY_TAB)}
                    className={`tab-link block ${
                      activeTab === ACTIVITY_TAB ? '' : ''
                    }`}
                  >
                    <a
                      className={`-mb-px flex cursor-pointer items-center justify-center border-b-[3px] px-4 py-2 no-underline  ${
                        activeTab === ACTIVITY_TAB
                          ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                          : 'border-transparent text-muted-400'
                      }`}
                    >
                      Activity
                    </a>
                  </li>
                </ul>
              </div>

              <div className="w-full">
                {activeTab === RESOURCES_TAB && (
                  <div className="font-sans">
                    <h4 className="mb-4 text-xs uppercase text-muted-400">
                      Servers
                    </h4>
                    <div className="mb-8 flex flex-col gap-4">
                      <ResourceCard
                        name="docker-ubuntu-s-451-x998"
                        location="FRA1"
                        ram="2GB"
                        storage="50GB"
                        ip="178.228.559.42"
                      />
                      <ResourceCard
                        name="docker-ubuntu-s-462-x943"
                        location="USA3"
                        ram="5GB"
                        storage="150GB"
                        ip="128.178.211.12"
                      />
                      <ResourceCard
                        name="docker-ubuntu-s-321-x726"
                        location="USA5"
                        ram="32GB"
                        storage="250GB"
                        ip="128.431.311.43"
                      />
                      <ResourceCard
                        name="docker-ubuntu-s-972-x712"
                        location="DE1"
                        ram="16GB"
                        storage="150GB"
                        ip="128.221.111.35"
                      />
                      <ResourceCard
                        name="docker-ubuntu-s-611-x824"
                        location="USA9"
                        ram="64GB"
                        storage="1TB"
                        ip="128.732.032.11"
                      />
                    </div>

                    <h4 className="mb-4 text-xs uppercase text-muted-400">
                      Create
                    </h4>
                    <div className="py-4">
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="relative font-sans">
                          <Link href="#" className="flex items-center gap-3">
                            <IconBox
                              icon="ph:database-duotone"
                              size="sm"
                              color="primary"
                              variant="pastel"
                            />
                            <div>
                              <h3 className="text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                                Managed database
                              </h3>
                              <p className="text-sm text-muted-400">
                                Worry free database management
                              </p>
                            </div>
                          </Link>
                        </div>
                        <div className="relative font-sans">
                          <Link href="#" className="flex items-center gap-3">
                            <IconBox
                              icon="ph:squares-four-duotone"
                              size="sm"
                              color="info"
                              variant="pastel"
                            />
                            <div>
                              <h3 className="text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                                Start using spaces
                              </h3>
                              <p className="text-sm text-muted-400">
                                Setup scalable storage
                              </p>
                            </div>
                          </Link>
                        </div>
                        <div className="relative font-sans">
                          <Link href="#" className="flex items-center gap-3">
                            <IconBox
                              icon="ph:magnet-duotone"
                              size="sm"
                              color="warning"
                              variant="pastel"
                            />
                            <div>
                              <h3 className="text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                                Load balancer
                              </h3>
                              <p className="text-sm text-muted-400">
                                Distribute traffic between machines
                              </p>
                            </div>
                          </Link>
                        </div>
                        <div className="relative font-sans">
                          <Link href="#" className="flex items-center gap-3">
                            <IconBox
                              icon="ph:drop-duotone"
                              size="sm"
                              color="danger"
                              variant="pastel"
                            />
                            <div>
                              <h3 className="text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                                Snapshots
                              </h3>
                              <p className="text-sm text-muted-400">
                                Take snapshots of your servers
                              </p>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === ACTIVITY_TAB && (
                  <div className="w-full">
                    <div className="flex flex-col gap-4">
                      <Card
                        shape="smooth"
                        color="contrast"
                        className="flex items-center p-4"
                      >
                        <div className="me-3 flex items-center justify-center text-primary-500">
                          <Icon className="h-6 w-6" icon="ph:note-duotone" />
                        </div>
                        <div className="font-sans">
                          <h3 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                            New invoice generated
                          </h3>
                          <p className="text-xs text-muted-400">
                            55 minutes ago
                          </p>
                        </div>
                        <div className="ms-auto flex items-center gap-4">
                          <div>
                            <Icon
                              icon="ph:bell-simple-duotone"
                              className="h-5 w-5 text-yellow-400"
                            />
                          </div>
                          <Button className="!h-8">Clear</Button>
                        </div>
                      </Card>

                      <Card
                        shape="smooth"
                        color="contrast"
                        className="flex items-center p-4"
                      >
                        <div className="me-3 flex items-center justify-center text-primary-500">
                          <Icon
                            className="h-6 w-6"
                            icon="ph:cloud-check-duotone"
                          />
                        </div>
                        <div className="font-sans">
                          <h3 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                            Cloud sync complete
                          </h3>
                          <p className="text-xs text-muted-400">2 hours ago</p>
                        </div>
                        <div className="ms-auto flex items-center gap-4">
                          <div>
                            <Icon
                              icon="ph:bell-simple-duotone"
                              className="h-5 w-5 text-yellow-400"
                            />
                          </div>
                          <Button className="!h-8">Clear</Button>
                        </div>
                      </Card>

                      <Card
                        shape="smooth"
                        color="contrast"
                        className="flex items-center p-4"
                      >
                        <div className="me-3 flex items-center justify-center text-primary-500">
                          <Icon
                            className="h-6 w-6"
                            icon="ph:database-duotone"
                          />
                        </div>
                        <div className="font-sans">
                          <h3 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                            Database installation complete
                          </h3>
                          <p className="text-xs text-muted-400">5 hours ago</p>
                        </div>
                        <div className="ms-auto flex items-center gap-4">
                          <div>
                            <Icon
                              icon="ph:bell-simple-duotone"
                              className="h-5 w-5 text-yellow-400"
                            />
                          </div>
                          <Button className="!h-8">Clear</Button>
                        </div>
                      </Card>

                      <Card
                        shape="smooth"
                        color="contrast"
                        className="flex items-center p-4"
                      >
                        <div className="me-3 flex items-center justify-center text-primary-500">
                          <Icon
                            className="h-6 w-6"
                            icon="ph:cloud-check-duotone"
                          />
                        </div>
                        <div className="font-sans">
                          <h3 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                            Cloud backup complete
                          </h3>
                          <p className="text-xs text-muted-400">7 hours ago</p>
                        </div>
                        <div className="ms-auto flex items-center gap-4">
                          <div>
                            <Icon
                              icon="ph:bell-simple-duotone"
                              className="h-5 w-5 text-muted-300 dark:text-muted-800"
                            />
                          </div>
                          <Button className="!h-8">Clear</Button>
                        </div>
                      </Card>

                      <Card
                        shape="smooth"
                        color="contrast"
                        className="flex items-center p-4"
                      >
                        <div className="me-3 flex items-center justify-center text-primary-500">
                          <Icon className="h-6 w-6" icon="ph:users-duotone" />
                        </div>
                        <div className="font-sans">
                          <h3 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                            Billing notification sent
                          </h3>
                          <p className="text-xs text-muted-400">10 hours ago</p>
                        </div>
                        <div className="ms-auto flex items-center gap-4">
                          <div>
                            <Icon
                              icon="ph:bell-simple-duotone"
                              className="h-5 w-5 text-muted-300 dark:text-muted-800"
                            />
                          </div>
                          <Button className="!h-8">Clear</Button>
                        </div>
                      </Card>

                      <Card
                        shape="smooth"
                        color="contrast"
                        className="flex items-center p-4"
                      >
                        <div className="me-3 flex items-center justify-center text-primary-500">
                          <Icon
                            className="h-6 w-6"
                            icon="ph:hard-drives-duotone"
                          />
                        </div>
                        <div className="font-sans">
                          <h3 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                            Server installation complete
                          </h3>
                          <p className="text-xs text-muted-400">2 days ago</p>
                        </div>
                        <div className="ms-auto flex items-center gap-4">
                          <div>
                            <Icon
                              icon="ph:bell-simple-duotone"
                              className="h-5 w-5 text-muted-300 dark:text-muted-800"
                            />
                          </div>
                          <Button className="!h-8">Clear</Button>
                        </div>
                      </Card>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8">
              <h4 className="mb-4 text-xs uppercase text-muted-400">
                Statistics
              </h4>
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-6 ltablet:col-span-6">
                  <div className="rounded-lg border border-muted-200 bg-white p-6 dark:border-muted-800 dark:bg-muted-950">
                    <h4 className="mb-6 font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                      Metrics
                    </h4>
                    <div className="flex">
                      <div className="flex w-1/3 flex-col items-center">
                        <CircleChartWidget
                          circleColor="primary"
                          circlePercentage={58}
                          height={50}
                          width={50}
                        >
                          <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                            <span>58%</span>
                          </div>
                        </CircleChartWidget>
                        <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                          Load balance
                        </span>
                      </div>
                      <div className="flex w-1/3 flex-col items-center">
                        <CircleChartWidget
                          circleColor="primary"
                          circlePercentage={34}
                          height={50}
                          width={50}
                        >
                          <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                            <span>32%</span>
                          </div>
                        </CircleChartWidget>
                        <span className=" block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                          Visitors
                        </span>
                      </div>
                      <div className="flex w-1/3 flex-col items-center">
                        <CircleChartWidget
                          circlePercentage={82}
                          height={50}
                          width={50}
                        >
                          <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                            <span>82%</span>
                          </div>
                        </CircleChartWidget>

                        <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                          Sessions
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Ad eos igitur converte te, quaeso. Recte, inquit,
                      intellegis.
                    </p>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-6 ltablet:col-span-6">
                  <div className="rounded-lg border border-muted-200 bg-white p-6 dark:border-muted-800 dark:bg-muted-950">
                    <h4 className="mb-6 font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                      Performance
                    </h4>
                    <div className="flex">
                      <div className="flex w-1/3 flex-col items-center">
                        <CircleChartWidget
                          circleColor="primary"
                          circlePercentage={58}
                          height={50}
                          width={50}
                        >
                          <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                            <span>58%</span>
                          </div>
                        </CircleChartWidget>
                        <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                          CPU usage
                        </span>
                      </div>
                      <div className="flex w-1/3 flex-col items-center">
                        <CircleChartWidget
                          circleColor="primary"
                          circlePercentage={34}
                          height={50}
                          width={50}
                        >
                          <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                            <span>32%</span>
                          </div>
                        </CircleChartWidget>
                        <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                          RAM usage
                        </span>
                      </div>
                      <div className="flex w-1/3 flex-col  items-center">
                        <CircleChartWidget
                          circleColor="primary"
                          circlePercentage={82}
                          height={50}
                          width={50}
                        >
                          <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                            <span>99%</span>
                          </div>
                        </CircleChartWidget>

                        <span className=" block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                          Availability
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Ad eos igitur converte te, quaeso. Recte, inquit,
                      intellegis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 ltablet:col-span-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 ltablet:grid-cols-1">
              <Card shape="curved" color="contrast" className="p-6 font-sans">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-400 dark:bg-yellow-500/20">
                    <Icon icon="lucide:server" className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-muted-500">
                    Instances
                  </span>
                </div>
                <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                  1,863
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
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success-500/10 text-success-500 dark:bg-success-500/20">
                    <Icon icon="lucide:timer" className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-muted-500">
                    Sessions
                  </span>
                </div>
                <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                  49.4k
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
                    <Icon icon="lucide:user" className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-muted-500">
                    Accounts
                  </span>
                </div>
                <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                  125.6k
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
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger-500/10 text-danger-500 dark:bg-danger-500/20">
                    <Icon icon="lucide:alert-octagon" className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-muted-500">
                    Incidents
                  </span>
                </div>
                <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                  79
                </span>
                <div className="mt-3 flex gap-1 text-xs font-medium">
                  <span className="text-success-500">+11%</span>
                  <span className="text-muted-500 dark:text-muted-400">
                    last 20 days
                  </span>
                </div>
              </Card>
            </div>
            <Card
              color="contrast"
              className="relative flex w-full flex-col p-6"
            >
              <div className="z-50 ms-auto">
                <DropdownAction orientation="end">
                  <ActionItem
                    icon="ph:database-duotone"
                    text="Databases"
                    subtext="Manage databases"
                  />
                  <ActionItem
                    icon="ph:hard-drives-duotone"
                    text="Storage"
                    subtext="Manage your storage"
                  />

                  <ActionItem
                    icon="ph:lock-duotone"
                    text="Permissions"
                    subtext="Manage permissions"
                  />
                </DropdownAction>
              </div>
              <div className="mb-8 flex flex-col items-center justify-center font-sans">
                <div className="my-2 flex h-20 w-20 items-center justify-center rounded-full bg-primary-500/10 text-primary-500 dark:bg-primary-500/20">
                  <Icon icon="iconamoon:cloud-yes-thin" className="h-10 w-10" />
                </div>
                <h4 className="mt-3 text-lg font-light text-muted-800 dark:text-muted-100">
                  Cloud storage
                </h4>
                <p className="px-5 text-center text-sm font-normal text-muted-400 md:!px-0 xl:!px-8">
                  Track and monitor your storage usage
                </p>
              </div>
              <div className="flex flex-col">
                <div className="flex justify-between font-sans">
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    1.4 TB
                  </p>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    5 TB
                  </p>
                </div>
                <Progress value={26} size="sm" />
              </div>
            </Card>
            <Card shape="smooth" color="contrast" className="p-8">
              <Image
                height={200}
                width={200}
                className="mx-auto mb-4 w-full max-w-[280px]"
                src="/img/illustrations/hosting-2.svg"
                alt="illustration"
              />
              <div className="space-y-2 text-center">
                <h3 className="text-base font-light text-muted-800 dark:text-muted-100">
                  Activate your domain
                </h3>
                <p className="mx-auto max-w-[240px] text-xs text-muted-400">
                  Your plan comes with one custom domain that you can enable
                  immediately.
                </p>
                <Link
                  href="#"
                  className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                >
                  <span>Enable Now</span>
                  <Icon
                    icon="lucide:arrow-right"
                    className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </Card>

            <Card shape="smooth" color="contrast" className="p-8 font-sans">
              <h3 className="mb-8 text-base font-medium text-muted-800 dark:text-muted-100">
                Learn More
              </h3>

              <Link href="#" className="mb-4 block">
                <h3 className="text-sm text-primary-500">Product docs</h3>
                <p className="text-xs text-muted-400">
                  Technical overviews, how-tos and tutorials, release notes and
                  support material.
                </p>
              </Link>

              <Link href="#" className="mb-4 block">
                <h3 className="text-sm text-primary-500">Tutorials</h3>
                <p className="text-xs text-muted-400">
                  DevOps and development guidelines to help you get started
                  fast.
                </p>
              </Link>

              <Link href="#" className="mb-4 block">
                <h3 className="text-sm text-primary-500">API & CLI docs</h3>
                <p className="text-xs text-muted-400">
                  Everything you need to know to be able to run your resources
                  programmatically.
                </p>
              </Link>
            </Card>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default HostingDashboard;
