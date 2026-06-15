import React from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/elements/base/button/Button';

const notify = () => toast.error("This didn't work.");

const ToastError = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Button onClick={notify}>Show error toast</Button>
    </div>
  );
};

export default ToastError;
