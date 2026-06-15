import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconVariantsDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <IconButton variant="solid" color="primary" shape="smooth">
        <Icon icon="ph:moon-duotone" className="h-4 w-4" />
      </IconButton>
      <IconButton variant="pastel" color="primary" shape="smooth">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="primary" shape="smooth">
        <Icon icon="ph:moon-duotone" className="h-6 w-6" />
      </IconButton>
    </div>
  );
};

export default ButtonIconVariantsDocs;
