import React from 'react';
import IconBox from '@/components/elements/base/iconbox/IconBox';

const IconBoxColorsOutlinedDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="default"
        icon="ph:calculator-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="contrast"
        icon="ph:robot-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="muted"
        icon="ph:storefront-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="primary"
        icon="ph:traffic-cone-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="info"
        icon="ph:globe-hemisphere-west-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="success"
        icon="ph:leaf-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="warning"
        icon="ph:warning-duotone"
      />
      <IconBox
        variant="outlined"
        size="md"
        shape="full"
        color="danger"
        icon="ph:skull-duotone"
      />
    </div>
  );
};

export default IconBoxColorsOutlinedDocs;
