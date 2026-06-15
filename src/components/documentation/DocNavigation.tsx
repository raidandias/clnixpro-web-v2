import React, { type FC } from 'react';
import { Icon } from '@iconify/react';
import Link from 'next/link';
import Card from '@/components/elements/base/card/Card';

interface DocNavigationProps {
  prevLabel: string;
  prevHref: string;
  nextLabel: string;
  nextHref: string;
}

const DocNavigation: FC<DocNavigationProps> = ({
  prevHref,
  prevLabel,
  nextHref,
  nextLabel,
}) => {
  return (
    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
      <Link
        href={prevHref}
        className="group relative flex w-full flex-col gap-4 rounded-lg border border-muted-200 p-4 text-end dark:border-muted-800"
      >
        <Card
          color="contrast"
          className="flex items-center justify-between gap-2 p-6 font-sans transition-colors duration-300 group-hover:border-primary-500 dark:group-hover:border-primary-500"
        >
          <Icon
            icon="lucide:arrow-left"
            className="h-4 w-4 text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:group-hover:text-primary-500"
          />
          <div>
            <p className="text-xs uppercase text-muted-400">Previous Section</p>
            <h5 className="text-muted-500 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-200 dark:group-hover:text-primary-500">
              {prevLabel}
            </h5>
          </div>
        </Card>
      </Link>
      <Link
        href={nextHref}
        className="group relative flex w-full flex-col gap-4 rounded-lg border border-muted-200 p-4 dark:border-muted-800"
      >
        <Card
          color="contrast"
          className="flex items-center justify-between gap-2 p-6 transition-colors duration-300 group-hover:border-primary-500 dark:group-hover:border-primary-500"
        >
          <div>
            <p className="text-xs uppercase text-muted-400">Next Section</p>
            <h5 className="text-muted-500 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-200 dark:group-hover:text-primary-500">
              {nextLabel}
            </h5>
          </div>
          <Icon
            icon="lucide:arrow-right"
            className="h-4 w-4 text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:group-hover:text-primary-500"
          />
        </Card>
      </Link>
    </div>
  );
};

export default DocNavigation;
