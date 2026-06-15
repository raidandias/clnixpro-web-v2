import React from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/elements/base/button/Button';

const saveSettings = (settings: string) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve(settings);
      } else {
        reject(new Error('Could not save settings'));
      }
    }, 2000);
  });

const notify = () =>
  toast.promise(saveSettings('Hello World'), {
    loading: 'Saving...',
    success: <b>Settings saved!</b>,
    error: <b>Could not save.</b>,
  });

const ToastPromise = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Button onClick={notify}>Show promise toast</Button>
    </div>
  );
};

export default ToastPromise;
