import React from 'react';
import IconBox from '@/components/elements/base/iconbox/IconBox';

const IconBoxShapesDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconBox
        variant="solid"
        size="md"
        shape="straight"
        icon="ph:calculator-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="rounded"
        icon="ph:robot-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="smooth"
        icon="ph:storefront-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="curved"
        icon="ph:traffic-cone-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        icon="ph:globe-hemisphere-west-duotone"
      />
    </div>
  );
};

export default IconBoxShapesDocs;
