import React from 'react';
import IconBox from '@/components/elements/base/iconbox/IconBox';

const IconBoxShadowsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="default"
        shadow="default"
        icon="ph:calculator-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="contrast"
        shadow="contrast"
        icon="ph:robot-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="muted"
        shadow="muted"
        icon="ph:storefront-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="primary"
        shadow="primary"
        icon="ph:traffic-cone-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="info"
        shadow="info"
        icon="ph:globe-hemisphere-west-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="success"
        shadow="success"
        icon="ph:leaf-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="warning"
        shadow="warning"
        icon="ph:warning-duotone"
      />
      <IconBox
        variant="solid"
        size="md"
        shape="full"
        color="danger"
        shadow="danger"
        icon="ph:skull-duotone"
      />
    </div>
  );
};

export default IconBoxShadowsDocs;
