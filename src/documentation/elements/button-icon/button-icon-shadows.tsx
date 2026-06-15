import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconShadowsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconButton variant="solid" color="default" shadow="default">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="contrast" shadow="contrast">
        <Icon icon="ph:github-logo-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="muted" shadow="muted">
        <Icon icon="ph:game-controller-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="primary" shadow="primary">
        <Icon icon="ph:heart-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="info" shadow="info">
        <Icon icon="ph:storefront-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="success" shadow="success">
        <Icon icon="ph:leaf-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="warning" shadow="warning">
        <Icon icon="ph:warning-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="danger" shadow="danger">
        <Icon icon="ph:skull-duotone" className="h-5 w-5" />
      </IconButton>
    </div>
  );
};

export default ButtonIconShadowsDocs;
