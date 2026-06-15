import React from 'react';
import Image from 'next/image';
import { useDashboardContext } from '@/context/DashboardContext';
import { Icon } from '@iconify/react';
import CalendarWidget from '@/components/widgets/CalendarWidget';
import { teamMembers } from '@/data/panel';

const Panel = () => {
  const { isPanelOpened, sidebarOpened, setIsPanelOpened } =
    useDashboardContext();
  return (
    <div
      className={`fixed end-0 top-0 z-[11] h-full w-[340px] border bg-white shadow-lg shadow-muted-300/30 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30 ${
        isPanelOpened ? 'translate-x-0' : 'translate-x-full'
      } ${sidebarOpened ? '' : ''}`}
    >
      <div className="flex h-20 items-center justify-between px-6 text-base">
        <h2 className="font-sans text-sm font-light uppercase leading-tight tracking-wide text-muted-800 dark:text-muted-100">
          My Schedule
        </h2>
        <button
          onClick={() => setIsPanelOpened(false)}
          className="mask mask-blob flex h-10 w-10 cursor-pointer items-center justify-center text-xl text-muted-400 transition-colors duration-300 hover:bg-muted-200 dark:text-muted-100 dark:hover:bg-muted-800"
        >
          <Icon icon="lucide:arrow-right" />
        </button>
      </div>
      <div className="mb-16 h-[310px] p-6 pt-0">
        <CalendarWidget />
        <div className="calendar-button mt-4">
          <button className="flex h-12 w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-muted-200 bg-white px-4 py-2 text-center text-muted-800 transition-all duration-300 hover:border-primary-500 hover:text-primary-500 dark:border-muted-800 dark:bg-muted-800 dark:text-muted-200 dark:hover:border-primary-500 dark:hover:text-primary-500">
            <Icon icon="ion:calendar-outline" className="h-4 w-4" />
            <span>Manage Schedule</span>
          </button>
        </div>
      </div>
      <div className="flex h-10 items-center justify-between px-6">
        <h2 className="font-sans text-xs font-light uppercase leading-tight tracking-wide text-muted-800 dark:text-muted-100">
          My Team
        </h2>
      </div>
      <div className="slimscroll h-[calc(100%_-_504px)] overflow-y-auto px-6 pb-6 pt-0">
        {teamMembers.map((member, index) => (
          <a
            className="flex cursor-pointer items-center justify-start gap-2 rounded-lg p-3 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900"
            key={index}
          >
            <Image
              height={350}
              width={350}
              className="mask mask-blob relative block h-8 w-8 shrink-0"
              src={member.avatar}
              alt={member.name}
            />

            <div>
              <span className="block font-sans text-xs font-medium leading-tight text-muted-800 dark:text-muted-100">
                {member.name}
              </span>
              <span className="block text-xs leading-tight text-muted-400">
                {member.job}
              </span>
            </div>
            <button className="mask mask-blob ms-auto flex h-9 w-9 items-center justify-center bg-white dark:bg-muted-800">
              <Icon icon="lucide:arrow-right" className="text-muted-400" />
            </button>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Panel;
