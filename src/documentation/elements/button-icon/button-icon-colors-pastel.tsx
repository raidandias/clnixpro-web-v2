import React from 'react';
import { Icon } from '@iconify/react';
import IconButton from '@/components/elements/base/button-icon/IconButton';

const ButtonIconColorsPastelDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <IconButton variant="pastel" color="default">
        <Icon icon="ph:moon-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="contrast">
        <Icon icon="ph:github-logo-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="muted">
        <Icon icon="ph:game-controller-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="primary">
        <Icon icon="ph:heart-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="info">
        <Icon icon="ph:storefront-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="success">
        <Icon icon="ph:leaf-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="warning">
        <Icon icon="ph:warning-duotone" className="h-5 w-5" />
      </IconButton>
      <IconButton variant="pastel" color="danger">
        <Icon icon="ph:skull-duotone" className="h-5 w-5" />
      </IconButton>
    </div>
  );
};

export default ButtonIconColorsPastelDocs;
