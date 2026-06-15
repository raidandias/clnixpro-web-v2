import React, { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Progress from '@/components/elements/base/progress/Progress';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';

import { task } from '@/data/task';

const ProjectTask = () => {
  const [activeSubtask, setActiveSubtask] = useState(task.subtasks[0]);
  const people = task.subtasks.map((item) => {
    return item.assignee;
  });
  const totalSubtaskItems = task.subtasks.reduce(
    (total, subtask) => total + subtask.items.length,
    0,
  );
  const completedTotalSubtaskItems = task.subtasks.reduce(
    (total, subtask) =>
      total + subtask.items.filter((item) => item.completed === true).length,
    0,
  );
  const totalProgress = (completedTotalSubtaskItems / totalSubtaskItems) * 100;
  return (
    <Layout title="Project Details" color="muted">
      <div className="mx-auto py-5">
        <div className="mb-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <Card
              color="contrast"
              shape="curved"
              className="flex h-full flex-col"
            >
              <div className="flex flex-wrap items-center gap-3 border-b border-muted-200 px-6 py-3 dark:border-muted-800 md:flex-nowrap">
                <div className="mask mask-blob flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-800">
                  <Image
                    src={task.project.image}
                    className="mask mask-blob h-12 w-12 shrink-0 scale-90 object-cover"
                    alt=""
                    width={800}
                    height={600}
                  />
                </div>
                <div className="font-sans md:px-0">
                  <h2 className="text-start text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                    {task.project.title}
                  </h2>
                  <h4 className="mx-auto max-w-xs text-start text-xs text-muted-500 lg:mx-0 lg:max-w-none ltablet:mx-0 ltablet:max-w-none">
                    Due date: {task.project.deadline}
                  </h4>
                </div>
                <div className="relative w-full md:ms-auto md:w-auto">
                  <ButtonLink
                    href="/content-project"
                    color="muted"
                    className="w-full md:w-auto"
                  >
                    <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                    <span>Back to Project</span>
                  </ButtonLink>
                </div>
              </div>
              <div className="flex grow flex-col space-y-2 p-6">
                <h2 className="text-xl font-normal text-muted-800 dark:text-muted-100">
                  {task.title}
                </h2>
                <p className="mb-4 max-w-2xl text-sm text-muted-500 dark:text-muted-400">
                  {task.description}
                </p>
              </div>
              <div className="mt-auto flex items-center gap-2 px-6 pb-6">
                <Button className="w-full md:w-auto">
                  <Icon icon="lucide:check" className="h-4 w-4" />
                  <span>Set as Complete</span>
                </Button>
              </div>
            </Card>
          </div>
          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2">
                <div className="rounded-xl bg-muted-200 p-5 dark:bg-muted-950">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-medium leading-none text-muted-800 dark:text-muted-100">
                      <span className="mb-2 block font-normal opacity-80">
                        Good day,
                      </span>
                      <span className="block">Clark Smith</span>
                    </div>
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white dark:bg-muted-900">
                      <ProgressCircle
                        size={60}
                        thickness={2}
                        color="primary"
                        value={totalProgress}
                      />
                      <span className="absolute start-1/2 top-1/2 ms-0.5 block -translate-x-1/2 -translate-y-1/2 text-xs font-semibold text-primary-500">
                        {totalProgress.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <Button>
                      <Icon icon="lucide:mail" className="h-4 w-4" />
                      <span>Invite People</span>
                    </Button>
                    <div className="flex items-center justify-end">
                      {people.slice(0, 3).map((member, index) => (
                        <Avatar
                          key={index}
                          overlaps
                          size="xs"
                          src={member.picture}
                          alt="user photo"
                        />
                      ))}

                      {people.length > 3 && (
                        <Avatar
                          overlaps
                          size="xs"
                          text={`+${people.length - 3}`}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-muted-200 p-5 dark:bg-muted-950">
                <div className="text-2xl font-medium leading-none text-muted-800 dark:text-muted-100">
                  {completedTotalSubtaskItems}/{totalSubtaskItems}
                </div>
                <div className="mt-2 text-sm text-muted-500">
                  Items finished
                </div>
              </div>
              <div className="rounded-xl bg-muted-200 p-5 dark:bg-muted-950">
                <div className="text-2xl font-medium leading-none text-muted-800 dark:text-muted-100">
                  187
                </div>
                <div className="mt-2 text-sm text-muted-500">Tracked hours</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative lg:px-2">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {task.subtasks.map((subtask, index) => (
                  <div key={index} className="relative">
                    <input
                      type="radio"
                      name="subtask"
                      id={`subtask_${index}`}
                      className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      onChange={() => setActiveSubtask(subtask)}
                    />
                    <Card
                      shape="curved"
                      color="contrast"
                      shadow={activeSubtask === subtask ? 'flat' : 'none'}
                      className="h-full p-8 font-sans peer-checked:!border-primary-500"
                    >
                      <div className="flex h-full w-full flex-col">
                        <div className="mb-4 flex items-center gap-2 border-b border-muted-300 pb-4 dark:border-muted-800">
                          <Avatar src={subtask.assignee.picture} size="md">
                            <div className="absolute -bottom-0.5 -end-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon={`circle-flags:${subtask.assignee.flag}`}
                                  className="h-6 w-6"
                                />
                              </div>
                            </div>
                          </Avatar>

                          <div>
                            <h3 className="text-base font-medium leading-4 text-muted-800 dark:text-white">
                              {subtask.assignee.name}
                            </h3>
                            <p className="text-sm text-muted-400">
                              {subtask.assignee.role}
                            </p>
                          </div>
                        </div>
                        <div className="w-full">
                          <h3 className="mb-4 text-base font-medium leading-tight text-muted-800 dark:text-muted-50">
                            {subtask.title}
                          </h3>
                          <p className="text-xs font-semibold text-primary-500">
                            <span className="flex items-center">
                              <Icon
                                icon="ion:calendar-outline"
                                className="me-2 h-5 w-5"
                              />
                              <span>{subtask.deadline}</span>
                            </span>
                          </p>
                          <p className="mb-4 mt-2 text-sm text-muted-400">
                            {subtask.description}
                          </p>
                        </div>
                        <div className="mb-2 mt-auto flex items-center justify-between">
                          <p className="mt-2 text-xs text-muted-400">
                            {
                              subtask.items.filter(
                                (item) => item.completed === true,
                              ).length
                            }
                            /{subtask.items.length} subtasks completed
                          </p>
                        </div>
                        <Progress
                          value={
                            (subtask.items.filter(
                              (item) => item.completed === true,
                            ).length /
                              subtask.items.length) *
                            100
                          }
                          size="xs"
                        />
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                  <Card shape="curved" color="contrast" className="p-6">
                    <div className="mb-6 flex items-center justify-between">
                      <h4 className="font-sans text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                        Subtask Details
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {activeSubtask.items.map((item, index) => (
                        <div key={index}>
                          <input
                            className="peer hidden"
                            type="checkbox"
                            id={`task_${index}`}
                            defaultChecked={item.completed}
                          />
                          <label
                            className="pxer-checked:[&>span:first-child]:!border-success-500 flex h-10 cursor-pointer items-center rounded-xl px-2 hover:bg-muted-100 dark:hover:bg-muted-900 peer-checked:[&>span:first-child]:bg-success-500 peer-checked:[&>span:first-child]:text-white"
                            htmlFor={`task_${index}`}
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-muted-300 text-transparent dark:border-muted-800">
                              <Icon
                                icon="lucide:check"
                                className="h-3 w-3 text-current"
                              />
                            </span>
                            <span className="ms-4 select-none text-sm leading-tight text-muted-600 dark:text-muted-400">
                              {item.title}
                            </span>
                          </label>
                        </div>
                      ))}
                      <button className="mt-2 flex h-8 w-full items-center rounded px-2 text-sm font-medium">
                        <Icon
                          icon="lucide:plus"
                          className="h-5 w-5 shrink-0 text-muted-400"
                        />
                        <input
                          className="ms-4 h-8 flex-grow bg-transparent font-medium text-muted-600 placeholder:text-muted-300 focus:outline-none dark:text-muted-300 dark:placeholder-muted-700"
                          type="text"
                          placeholder="add a new task"
                        />
                      </button>
                    </div>
                  </Card>
                </div>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProjectTask;
