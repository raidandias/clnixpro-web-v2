import React, { type FC } from 'react';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import type { Task } from '@/types';

const TasksWrapper: FC<{ title: string; tasks: Task[] }> = ({
  title,
  tasks,
}) => {
  return (
    <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
      <Card shape="curved" color="contrast" className="p-4">
        <div className="mb-5 flex items-center justify-between">
          <h4 className="font-sans text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
            {title} <small>({tasks.length})</small>
          </h4>

          <DropdownAction orientation="end">
            <ActionItem
              icon="ph:pencil-line-duotone"
              text="Edit"
              subtext="Change group name"
            />
            <ActionItem
              icon="ph:lock-simple-duotone"
              text="Lock"
              subtext="Lock this group"
            />

            <ActionItem
              icon="ph:circles-three-plus-duotone"
              text="New Task"
              subtext="New group task"
            />
          </DropdownAction>
        </div>
        {tasks.map((task, index) => (
          <div
            key={index}
            className="relative mb-5 overflow-visible rounded-lg border border-muted-200 bg-white p-6 pt-14 transition-all duration-300 last:mb-0 hover:!border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-900/60 dark:hover:shadow-muted-800/20 md:pt-6"
          >
            <div
              className="absolute start-0 top-0 h-1 w-0 min-w-0 bg-primary-500 transition-all duration-500"
              data-progress="83"
            ></div>
            <div className="flex flex-col items-center justify-between md:flex-row">
              <div className="mb-2.5 font-sans leading-tight md:mb-0">
                <span className="block text-center text-base font-normal text-muted-800 dark:text-muted-100 md:text-start">
                  {task.title}
                </span>
                <span className="block text-center text-xs text-muted-400 md:text-start">
                  {task.due}
                </span>
              </div>
              <div className="flex flex-col items-center md:flex-row">
                <div className="my-4 flex min-w-[110px] md:my-0 md:me-6 ptablet:hidden">
                  <progress
                    className="block h-[.35rem] w-full appearance-none overflow-hidden rounded-full border-none p-0 progress-container:bg-muted-200 progress-bar:rounded-full progress-bar:bg-primary-500 dark:progress-container:bg-muted-800"
                    value={task.progress}
                    max="100"
                  >
                    {task.progress}%
                  </progress>
                </div>
                <div className="mb-4 flex min-w-[150px] items-center justify-center md:mb-0 md:justify-end">
                  <div className="flex items-center">
                    {task.members.slice(0, 3).map((avatar, i) => (
                      <Avatar
                        key={i}
                        overlaps
                        size="xxs"
                        src={avatar}
                        alt="user photo"
                      />
                    ))}

                    {task.members.length > 3 && (
                      <Avatar
                        overlaps
                        size="xxs"
                        text={`+${task.members.length - 3}`}
                      />
                    )}
                  </div>
                </div>
                <div className="mx-8 flex items-center gap-2">
                  <Icon
                    icon="ph:timer-duotone"
                    className="h-5 w-5 text-muted-400"
                  />
                  <span className="block font-sans text-sm text-muted-400">
                    {task.subtaskCount}
                  </span>
                </div>
                <div className="absolute end-4 top-4 flex items-center justify-center md:static md:end-auto md:top-auto">
                  <DropdownAction orientation="end">
                    <ActionItem
                      href="content-project-task"
                      icon="ph:suitcase-duotone"
                      text="View"
                      subtext="View task details"
                    />
                    <ActionItem
                      icon="ph:pencil-line-duotone"
                      text="Edit"
                      subtext="Edit task details"
                    />
                    <ActionItem
                      icon="ph:users-four-duotone"
                      text="Invite"
                      subtext="Invite collaborators"
                    />
                  </DropdownAction>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default TasksWrapper;
