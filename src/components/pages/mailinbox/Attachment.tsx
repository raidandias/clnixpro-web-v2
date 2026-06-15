import React, { type FC } from 'react';
import { Icon } from '@iconify/react';

const Attachment: FC<{ title: string }> = ({ title }) => {
  return (
    <div className="group m-1.5 mt-0 flex cursor-pointer items-center justify-between rounded-full border border-muted-200 p-1.5 ps-4 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:border-muted-800 dark:hover:border-primary-500 dark:hover:shadow-muted-800/20">
      <span className="me-2 block text-sm font-normal text-muted-800 transition-all duration-300 dark:text-muted-100">
        {title}
      </span>
      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-muted-200 text-muted-800 transition-all duration-300 group-hover:rotate-[360deg] group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-white dark:border-muted-800 dark:text-muted-100">
        <Icon
          icon="lucide:arrow-down"
          className="transition-color h-3 w-3 duration-300"
        />
      </div>
    </div>
  );
};

export default Attachment;
