import React from 'react';
import Loader from '@/components/elements/base/loader/Loader';

const LoaderThicknessDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <Loader
        size={24}
        thickness={2}
        classNames="text-muted-300 dark:text-muted-100"
      />
      <Loader
        size={32}
        thickness={2}
        classNames="text-muted-300 dark:text-muted-100"
      />
      <Loader
        size={48}
        thickness={2}
        classNames="text-muted-300 dark:text-muted-100"
      />
      <Loader
        size={64}
        thickness={2}
        classNames="text-muted-300 dark:text-muted-100"
      />
    </div>
  );
};

export default LoaderThicknessDocs;
