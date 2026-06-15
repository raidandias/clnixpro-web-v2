import React from 'react';
import Progress from '@/components/elements/base/progress/Progress';

const ProgressSizesDocs = () => {
  return (
    <div className="flex max-w-xs flex-col gap-6">
      <Progress size="xs" value={25} />
      <Progress size="sm" value={45} />
      <Progress size="md" value={85} />
      <Progress size="lg" value={65} />
      <Progress size="xl" value={75} />
    </div>
  );
};

export default ProgressSizesDocs;
