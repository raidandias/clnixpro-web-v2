import React, { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';

import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';

import TasksWrapper from '@/components/pages/projects/TasksWrapper';
import ProjectFilesWrapper from '@/components/pages/projects/ProjectFilesWrapper';
import ProjectActivitiesWrapper from '@/components/pages/projects/ProjectActivitiesWrapper';

import { conception, ideas, reviews } from '@/data/project';

const TASKS_TAB = 'tasks-tab';

const FILES_TAB = 'files-tab';

const ACTIVITY_TAB = 'activity-tab';

const ProjectDetails = () => {
  const [activeTab, setActiveTab] = useState(TASKS_TAB);
  return (
    <Layout title="Project Details" color="muted">
      <div className="mx-auto py-5">
        <div className="mb-6 flex flex-col items-center gap-3 lg:flex-row">
          <div className="mask mask-blob flex h-20 w-20 items-center justify-center bg-white dark:bg-muted-800">
            <Image
              src="/img/ui/11.png"
              className="mask mask-blob h-20 w-20 shrink-0 scale-90 object-cover"
              alt=""
              width={800}
              height={600}
            />
          </div>
          <div className="space-y-1 px-1.5 font-sans md:px-0">
            <h2 className="text-center text-2xl font-light text-muted-800 dark:text-muted-100 lg:text-start">
              Project Management App
            </h2>
            <h4 className="mx-auto mb-4 max-w-xs text-center text-sm text-muted-500 lg:mx-0 lg:max-w-none lg:text-start ltablet:mx-0 ltablet:max-w-none">
              Should close before Nov 27, 2023
            </h4>
          </div>
          <div className="my-4 flex items-center justify-center gap-1 lg:my-0 lg:me-4 lg:ms-auto lg:justify-start ltablet:my-0">
            <Icon
              icon="ph:timer-duotone"
              className="h-6 w-6 shrink-0 text-primary-500"
            />
            <span className="block text-base font-light text-muted-500">
              38/42
            </span>
          </div>
          <div className="mb-8 flex items-center justify-start md:mb-0">
            <div className="flex items-center">
              <Avatar
                size="xs"
                overlaps
                src="/img/avatars/10.svg"
                alt="user photo"
              />

              <Avatar
                size="xs"
                overlaps
                src="/img/avatars/25.svg"
                alt="user photo"
              />

              <Avatar
                size="xs"
                overlaps
                src="/img/avatars/24.svg"
                alt="user photo"
              />

              <Avatar size="xs" overlaps text="+8" />
            </div>
          </div>
        </div>

        <div className="relative px-2">
          <div className="mb-6 flex items-stretch justify-between overflow-x-auto whitespace-nowrap">
            <ul className="flex flex-grow items-center border-b border-muted-200 dark:border-muted-800">
              <li
                onClick={() => setActiveTab(TASKS_TAB)}
                className={`block ${activeTab === TASKS_TAB ? '' : ''}`}
              >
                <a
                  className={`-mb-px flex cursor-pointer items-center justify-center border-b-[3px] px-4 py-2 no-underline  ${
                    activeTab === TASKS_TAB
                      ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                      : 'border-transparent text-muted-400'
                  }`}
                >
                  Tasks
                </a>
              </li>
              <li
                onClick={() => setActiveTab(FILES_TAB)}
                className={`block ${activeTab === FILES_TAB ? '' : ''}`}
              >
                <a
                  className={`-mb-px flex cursor-pointer items-center justify-center border-b-[3px] px-4 py-2 no-underline  ${
                    activeTab === FILES_TAB
                      ? 'border-primary-500  text-muted-800 dark:text-muted-100'
                      : 'border-transparent text-muted-400'
                  }`}
                >
                  Files
                </a>
              </li>
              <li
                onClick={() => setActiveTab(ACTIVITY_TAB)}
                className={`block ${activeTab === ACTIVITY_TAB ? '' : ''}`}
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
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
              {activeTab === TASKS_TAB && (
                <div className="relative">
                  <div>
                    <div className="mb-7 flex flex-col items-center md:flex-row md:justify-between">
                      <div className="flex items-center font-sans">
                        <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                          Tasks
                        </span>
                        <button
                          type="button"
                          className="mx-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-muted-200 text-muted-400 transition-all duration-300 hover:bg-primary-500 hover:text-white dark:bg-muted-800 dark:hover:bg-primary-500"
                        >
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2.5 min-w-[250px] md:mt-0">
                        <Input
                          icon="lucide:search"
                          color="contrast"
                          placeholder="Filter tasks..."
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <div className="flex flex-col gap-6">
                        <TasksWrapper tasks={reviews} title="Reviews" />
                        <TasksWrapper tasks={conception} title="Conception" />
                        <TasksWrapper tasks={ideas} title="Ideas" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === FILES_TAB && (
                <div className="relative">
                  <div>
                    <div className="mb-7 flex flex-col items-center md:flex-row md:justify-between">
                      <div className="flex items-center font-sans">
                        <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                          Files
                        </span>
                        <button
                          type="button"
                          className="mx-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-muted-200 text-muted-400 transition-all duration-300 hover:bg-primary-500 hover:text-white dark:bg-muted-800 dark:hover:bg-primary-500"
                        >
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2.5 min-w-[250px] md:mt-0">
                        <Input
                          icon="lucide:search"
                          color="contrast"
                          placeholder="Filter files..."
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <div className="flex flex-col gap-6">
                        <ProjectFilesWrapper />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === ACTIVITY_TAB && (
                <div className="relative">
                  <div>
                    <div className="mb-7 flex flex-col items-center md:flex-row md:justify-between">
                      <div className="flex items-center font-sans">
                        <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                          Activity
                        </span>
                        <button
                          type="button"
                          className="mx-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-muted-200 text-muted-400 transition-all duration-300 hover:bg-primary-500 hover:text-white dark:bg-muted-800 dark:hover:bg-primary-500"
                        >
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2.5 min-w-[250px] md:mt-0">
                        <Input
                          icon="lucide:search"
                          color="contrast"
                          placeholder="Filter items..."
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <div className="flex flex-col gap-6">
                        <ProjectActivitiesWrapper />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mb-7 flex flex-col items-center md:flex-row md:justify-between">
                <div className="flex items-center font-sans">
                  <span className="block text-xl font-light text-muted-800 dark:text-muted-100">
                    Project Info
                  </span>
                </div>
                <div className="relative">
                  <ButtonLink href="#" color="primary">
                    Edit Project
                  </ButtonLink>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                  <Card shape="curved" color="contrast" className="p-6">
                    <div className="mb-6 flex items-center justify-between">
                      <h4 className="font-sans text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                        Project details
                      </h4>
                    </div>
                    <ul className="space-y-6">
                      <li className="flex gap-3">
                        <div>
                          <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                            Overview
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Eam tum adesse, cum dolor omnis absit;
                            Quibusnam praeteritis? Quantum Aristoxeni ingenium
                            consumptum videmus in musicis.
                          </p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div>
                          <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                            Budget
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400">
                            <span>between</span>
                            <span className="px-1 font-semibold text-muted-800 dark:text-muted-100">
                              $20k
                            </span>
                            <span>and</span>
                            <span className="px-1 font-semibold text-muted-800 dark:text-muted-100">
                              $28k
                            </span>
                          </p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div>
                          <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                            Deadline
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400">
                            Before <span>Nov 27, 2023</span>
                          </p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div>
                          <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                            Customer
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400">
                            Renova Systems Ltd.
                          </p>
                        </div>
                      </li>
                    </ul>
                  </Card>
                </div>
                <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                  <ListWidget shape="curved" title="Project Team">
                    <ListWidgetItem
                      title="Kendra Wilson"
                      text="UI/UX Designer"
                      avatar="/img/avatars/10.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="Melany Smith"
                      text="Project Manager"
                      avatar="/img/avatars/25.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="Anna Lopez"
                      text="Sales Manager"
                      avatar="/img/avatars/24.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="Maya Piretti"
                      text="Web Developer"
                      avatar="/img/avatars/2.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="John Baxter"
                      text="Frontend Developer"
                      avatar="/img/avatars/11.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="Howard Stern"
                      text="Solution Architect"
                      avatar="/img/avatars/20.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="Hermann Mayer"
                      text="Backend Developer"
                      avatar="/img/avatars/16.svg"
                      href="#"
                    />
                    <ListWidgetItem
                      title="Helen Millgage"
                      text="Backend Developer"
                      avatar="/img/avatars/22.svg"
                      href="#"
                    />
                  </ListWidget>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetails;
