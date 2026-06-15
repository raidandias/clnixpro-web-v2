import React from 'react';
import IconBox from '@/components/elements/base/iconbox/IconBox';

const IconBoxSizesDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <IconBox variant="solid" size="xs" shape="full" icon="ph:nut-duotone" />
      <IconBox variant="solid" size="sm" shape="full" icon="ph:nut-duotone" />
      <IconBox variant="solid" size="md" shape="full" icon="ph:nut-duotone" />
      <IconBox variant="solid" size="lg" shape="full" icon="ph:nut-duotone" />
      <IconBox variant="solid" size="xl" shape="full" icon="ph:nut-duotone" />
    </div>
  );
};

export default IconBoxSizesDocs;
