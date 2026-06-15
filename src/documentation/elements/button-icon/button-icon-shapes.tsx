import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconShapesDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconButton variant="solid" shape="straight">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" shape="rounded">
        <Icon icon="ph:github-logo-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" shape="smooth">
        <Icon icon="ph:game-controller-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" shape="curved">
        <Icon icon="ph:heart-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" shape="full">
        <Icon icon="ph:storefront-duotone" className="h-5 w-5" />
      </IconButton>
    </div>
  );
};

export default ButtonIconShapesDocs;
