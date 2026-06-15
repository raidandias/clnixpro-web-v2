import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconColorsSolidDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconButton variant="solid" color="default">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="contrast">
        <Icon icon="ph:github-logo-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="muted">
        <Icon icon="ph:game-controller-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="primary">
        <Icon icon="ph:heart-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="info">
        <Icon icon="ph:storefront-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="success">
        <Icon icon="ph:leaf-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="warning">
        <Icon icon="ph:warning-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="danger">
        <Icon icon="ph:skull-duotone" className="h-5 w-5" />
      </IconButton>
    </div>
  );
};

export default ButtonIconColorsSolidDocs;
