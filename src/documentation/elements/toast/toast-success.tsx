import React from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/elements/base/button/Button';

const notify = () => toast.success('Successfully toasted!');

const ToastSuccess = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Button onClick={notify}>Show success toast</Button>
    </div>
  );
};

export default ToastSuccess;
