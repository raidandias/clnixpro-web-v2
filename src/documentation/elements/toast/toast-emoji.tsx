import React from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/elements/base/button/Button';

const notify = () =>
  toast('You did well, good job!', {
    icon: '👏',
  });

const ToastEmoji = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Button onClick={notify}>Show emoji toast</Button>
    </div>
  );
};

export default ToastEmoji;
