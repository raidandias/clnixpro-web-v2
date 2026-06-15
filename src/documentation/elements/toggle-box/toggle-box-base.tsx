import React from 'react';
import ToggleBox from '@/components/elements/base/toggle-box/ToggleBox';

const ToggleBoxBaseDocs = () => {
  return (
    <div className="grid max-w-4xl grid-cols-2 gap-6">
      <div className="flex flex-col gap-6">
        <ToggleBox shape="straight" title="How can I get support?">
          <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bork Quid
            de Platone aut de Democrito loquar? Egone quaeris, inquit, quid
            sentiam?
          </p>
        </ToggleBox>

        <ToggleBox shape="rounded" title="How can I download files?">
          <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bork Quid
            de Platone aut de Democrito loquar? Egone quaeris, inquit, quid
            sentiam?
          </p>
        </ToggleBox>
      </div>
      <div className="flex flex-col gap-6">
        <ToggleBox shape="smooth" title="How can I get a refund?">
          <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bork Quid
            de Platone aut de Democrito loquar? Egone quaeris, inquit, quid
            sentiam?
          </p>
        </ToggleBox>

        <ToggleBox shape="curved" title="How can I customize the product?">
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

export default ToggleBoxBaseDocs;
