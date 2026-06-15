import React, { type FC } from 'react';

import { Icon } from '@iconify/react';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

interface ResourceCardProps {
  name: string;
  location: 'FRA1' | 'USA3' | string;
  ram: '2GB' | '4GB' | '5GB' | '10GB' | string;
  storage: '5GB' | '10GB' | '25GB' | '50GB' | string;
  ip: string;
}

const ResourceCard: FC<ResourceCardProps> = ({
  ip,
  ram,
  storage,
  location,
  name,
}) => {
  return (
    <div className="relative flex flex-col items-center rounded-lg border border-muted-200 bg-white px-4 py-5 dark:border-muted-800 dark:bg-muted-950 md:flex-row">
      <div className="dot h-2 w-2 shrink-0 rounded-full bg-success-500"></div>
      <div className="card-icon mx-6 flex h-6 w-6 items-center justify-center py-4 text-primary-500 sm:py-0">
        <Icon icon="ph:hard-drives-duotone" className="h-6 w-6" />
      </div>
      <div className="text-center font-sans sm:text-start">
        <h3 className="text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
          {name}
        </h3>
        <p className="text-xs text-muted-400">
          {location} / {ram} / {storage} disk
        </p>
      </div>
      <div className="py-4 text-sm text-muted-400 sm:ms-12 sm:py-0">
        <span>{ip}</span>
      </div>
      <div className="flex items-center justify-end sm:ms-auto">
        <div className="flex h-5 w-5 items-center justify-center text-info-500 sm:me-4">
          <Icon icon="ph:drop-duotone" className="h-6 w-6" />
        </div>
        <div className="!absolute end-4 top-4 sm:!static sm:end-auto sm:top-auto">
          <DropdownAction orientation="end">
            <ActionItem
              icon="ph:chart-pie-slice"
              text="Monitor"
              subtext="See detailed stats"
            />
            <ActionItem
              icon="ph:hand-duotone"
              text="Manage"
              subtext="Manage server configuration"
            />
            <ActionItem
              icon="ph:gear-six-duotone"
              text="Pause"
              subtext="Pause server temporarily"
            />
          </DropdownAction>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
