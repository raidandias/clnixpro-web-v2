import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconColorsOutlinedDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconButton variant="outlined" color="default">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="contrast">
        <Icon icon="ph:github-logo-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="muted">
        <Icon icon="ph:game-controller-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="primary">
        <Icon icon="ph:heart-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="info">
        <Icon icon="ph:storefront-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="success">
        <Icon icon="ph:leaf-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="warning">
        <Icon icon="ph:warning-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="outlined" color="danger">
        <Icon icon="ph:skull-duotone" className="h-5 w-5" />
      </IconButton>
    </div>
  );
};

export default ButtonIconColorsOutlinedDocs;
