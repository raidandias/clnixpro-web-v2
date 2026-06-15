import React from 'react';
import toast from 'react-hot-toast';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';

const notify = () =>
  toast.custom((t) => (
    <div
      className={`${
        t.visible ? '!translate-y-0 !opacity-100' : '-translate-y-4 opacity-0'
      } pointer-events-auto flex w-full max-w-sm rounded-lg bg-white shadow-lg shadow-muted-300/30 ring-1 ring-primary-500 ring-opacity-5 transition-all duration-300 dark:bg-muted-800 dark:shadow-muted-800/20`}
    >
      <div className="w-0 flex-1 p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 pt-0.5">
            <Avatar size="sm" src="/img/avatars/15.svg" />
          </div>
          <div className="ms-3 flex-1">
            <p className="text-sm font-medium text-muted-900 dark:text-muted-100">
              Josh Meyers
            </p>
            <p className="mt-1 text-sm text-muted-500 dark:text-muted-400">
              Sure! 8:30pm works great!
            </p>
          </div>
        </div>
      </div>
      <div className="flex border-s border-muted-200 dark:border-muted-700">
        <button
          onClick={() => toast.dismiss(t.id)}
          className="flex w-full items-center justify-center rounded-none rounded-e-lg border border-transparent p-4 text-sm font-medium text-primary-600 transition-colors duration-300 hover:bg-muted-50 hover:text-primary-500 dark:hover:bg-muted-700"
        >
          Close
        </button>
      </div>
    </div>
  ));

const ToastCustom = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Button onClick={notify}>Show custom toast</Button>
    </div>
  );
};

export default ToastCustom;
