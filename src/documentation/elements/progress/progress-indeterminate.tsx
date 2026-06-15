import React from 'react';
import Progress from '@/components/elements/base/progress/Progress';

const ProgressIndeterminateDocs = () => {
  return (
    <div className="flex max-w-xs flex-col gap-6">
      <Progress size="sm" color="primary" />
      <Progress size="sm" color="info" />
      <Progress size="sm" color="success" />
      <Progress size="sm" color="warning" />
      <Progress size="sm" color="danger" />
    </div>
  );
};

export default ProgressIndeterminateDocs;
