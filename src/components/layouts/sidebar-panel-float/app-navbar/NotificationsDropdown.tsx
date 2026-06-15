import React from 'react';
import Dropdown from '@/components/elements/base/dropdown/Dropdown';
import { Icon } from '@iconify/react';

const NotificationsDropdown = () => {
  return (
    <Dropdown
      title="Notifications"
      orientation="end"
      toggleIcon="ph:bell-duotone"
      toggleClassNames="text-muted-400 hover:text-primary-500 hover:bg-primary-500/10 dark:hover:bg-primary-500/20 transition-colors duration-300"
    >
      <div className="px-2 pt-2">
        <div className="flex cursor-pointer gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900">
          <div className="relative flex h-9 w-9 min-w-[36px] items-center justify-center rounded-full border border-muted-200 bg-white shadow-lg shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30">
            <Icon
              icon="ph:notification-duotone"
              className="h-4 w-4 stroke-primary-500 stroke-[1.6px] text-primary-500 transition-[stroke] duration-300"
            />
          </div>
          <div>
            <p className="text-sm leading-snug text-muted-500">
              <a className="cursor-pointer font-medium text-primary-500 hover:underline">
                5 new invoices
              </a>{' '}
              were recently added to your account
            </p>
            <small className="text-xs text-muted-400">3 hours ago</small>
          </div>
        </div>

        <div className="flex cursor-pointer gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900">
          <div className="relative flex h-9 w-9 min-w-[36px] items-center justify-center rounded-full  border border-muted-200 bg-white shadow-lg shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30">
            <Icon
              icon="ph:notification-duotone"
              className="h-4 w-4 stroke-primary-500 stroke-[1.6px] text-primary-500 transition-[stroke] duration-300"
            />
          </div>
          <div>
            <p className="text-sm leading-snug text-muted-500">
              <a className="cursor-pointer font-medium text-primary-500 hover:underline">
                3 invoices
              </a>{' '}
              were marked as approved by 2 reviewers
            </p>
            <small className="text-xs text-muted-400">3 hours ago</small>
          </div>
        </div>

        <div className="flex cursor-pointer gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900">
          <div className="relative flex h-9 w-9 min-w-[36px] items-center justify-center rounded-full  border border-muted-200 bg-white shadow-lg shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30">
            <Icon
              icon="ph:warning-circle-duotone"
              className="h-4 w-4 stroke-primary-500 stroke-[1.6px] text-warning-500 transition-[stroke] duration-300"
            />
          </div>
          <div>
            <p className="text-sm leading-snug text-muted-500">
              Some items managed by you are on{' '}
              <a
                href="#"
                className="cursor-pointer font-medium text-warning-500 hover:underline"
              >
                overdue
              </a>
            </p>
            <small className="text-xs text-muted-400">5 hours ago</small>
          </div>
        </div>
      </div>
    </Dropdown>
  );
};

export default NotificationsDropdown;
