import React from 'react';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';

const ProgressCircleThicknessDocs = () => {
  return (
    <div className="flex max-w-xl items-end gap-6">
      <ProgressCircle size={45} value={25} thickness={2} color="primary" />
      <ProgressCircle size={55} value={45} thickness={3} color="primary" />
      <ProgressCircle size={75} value={85} thickness={4} color="primary" />
      <ProgressCircle size={85} value={65} thickness={5} color="primary" />
    </div>
  );
};

export default ProgressCircleThicknessDocs;
