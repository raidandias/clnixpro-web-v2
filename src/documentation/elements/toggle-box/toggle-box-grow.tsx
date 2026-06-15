import React from 'react';
import ToggleBox from '@/components/elements/base/toggle-box/ToggleBox';

const ToggleBoxGrowDocs = () => {
  return (
    <div className="grid max-w-4xl grid-cols-2 gap-6">
      <div className="flex flex-col gap-6">
        <ToggleBox title="How can I get support?" growOnExpand>
          <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bork Quid
            de Platone aut de Democrito loquar? Egone quaeris, inquit, quid
            sentiam?
          </p>
        </ToggleBox>
      </div>
    </div>
  );
};

export default ToggleBoxGrowDocs;
