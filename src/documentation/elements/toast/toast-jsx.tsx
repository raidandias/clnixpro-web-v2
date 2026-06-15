import React from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/elements/base/button/Button';

const notify = () =>
  toast((t) => (
    <div className="flex items-center gap-2">
      Rendered with <b>Jsx</b>
      <Button size="sm" color="muted" onClick={() => toast.dismiss(t.id)}>
        Dismiss
      </Button>
    </div>
  ));

const ToastJsx = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Button onClick={notify}>Show JSX toast</Button>
    </div>
  );
};

export default ToastJsx;
