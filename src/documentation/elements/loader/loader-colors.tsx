import React from 'react';
import Loader from '@/components/elements/base/loader/Loader';

const LoaderColorsDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <Loader size={48} classNames="text-muted-300 dark:text-muted-100" />
      <Loader size={48} classNames="text-primary-500" />
      <Loader size={48} classNames="text-success-500" />
      <Loader size={48} classNames="text-danger-500" />
      <Loader size={48} classNames="text-yellow-400" />
      <Loader size={48} classNames="text-violet-500" />
    </div>
  );
};

export default LoaderColorsDocs;
