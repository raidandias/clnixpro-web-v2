import React from 'react';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';

const ProgressCircleColorsDocs = () => {
  return (
    <div className="flex max-w-xl flex-wrap items-end gap-6">
      <ProgressCircle size={55} value={25} thickness={3} color="primary" />
      <ProgressCircle size={55} value={45} thickness={3} color="info" />
      <ProgressCircle size={55} value={85} thickness={3} color="success" />
      <ProgressCircle size={55} value={65} thickness={3} color="warning" />
      <ProgressCircle size={55} value={65} thickness={3} color="danger" />
      <ProgressCircle
        size={55}
        value={65}
        thickness={3}
        classNames="text-yellow-400"
      />
      <ProgressCircle
        size={55}
        value={65}
        thickness={3}
        classNames="text-green-500"
      />
      <ProgressCircle
        size={55}
        value={65}
        thickness={3}
        classNames="text-lime-500"
      />
    </div>
  );
};

export default ProgressCircleColorsDocs;
