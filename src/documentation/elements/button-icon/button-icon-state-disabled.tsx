import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconDisabledDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconButton variant="solid" color="default" disabled>
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="contrast" disabled>
        <Icon icon="ph:github-logo-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="muted" disabled>
        <Icon icon="ph:game-controller-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="primary" disabled>
        <Icon icon="ph:heart-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="info" disabled>
        <Icon icon="ph:storefront-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="success" disabled>
        <Icon icon="ph:leaf-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="warning" disabled>
        <Icon icon="ph:warning-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="solid" color="danger" disabled>
        <Icon icon="ph:skull-duotone" className="h-5 w-5" />
      </IconButton>
    </div>
  );
};

export default ButtonIconDisabledDocs;
