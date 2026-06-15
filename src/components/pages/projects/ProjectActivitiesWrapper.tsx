import React from 'react';
import Image from 'next/image';

import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import { activities } from '@/data/project';

const ProjectActivitiesWrapper = () => {
  return (
    <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
      <Card shape="smooth" color="contrast">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex flex-col items-center border-t border-muted-200 p-5 first:border-none dark:border-muted-800 md:flex-row"
          >
            <div className="me-4">
              <div className="relative block h-12 w-12 ">
                <Image
                  height={48}
                  width={48}
                  className="h-auto w-full rounded-full"
                  src={activity.image}
                  alt="user photo"
                />
              </div>
            </div>
            <div className="flex-shrink flex-grow basis-auto">
              <div className="my-2.5 text-center font-sans md:my-0 md:text-start">
                <p className="mx-auto max-w-[240px] text-base leading-tight text-muted-800 transition-colors duration-300 hover:text-primary-500 dark:text-muted-100 dark:hover:text-primary-500 sm:mx-0 sm:max-w-none md:block lg:mx-0 lg:max-w-none">
                  {activity.title}
                </p>
                <span className="mt-2 block text-xs text-muted-400 md:ms-0 md:mt-0 md:flex md:items-center lg:mt-0">
                  {activity.time}
                </span>
              </div>
            </div>
            <div className="relative">
              <DropdownAction orientation="end">
                <ActionItem
                  icon="ph:bell-simple-duotone"
                  text="View"
                  subtext="Notifiction details"
                />
                <ActionItem
                  icon="ph:bell-slash-duotone"
                  text="Unsubscribe"
                  subtext="Disable this feed"
                />
              </DropdownAction>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default ProjectActivitiesWrapper;
