import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconSizesDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <IconButton variant="solid" shape="smooth" size="sm">
        <Icon icon="ph:moon-duotone" className="h-4 w-4" />
      </IconButton>
      <IconButton variant="solid" shape="smooth" size="md">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" shape="smooth" size="lg">
        <Icon icon="ph:moon-duotone" className="h-6 w-6" />
      </IconButton>
    </div>
  );
};

export default ButtonIconSizesDocs;
