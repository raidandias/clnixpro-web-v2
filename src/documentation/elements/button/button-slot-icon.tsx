import React from 'react';
import { Icon } from '@iconify/react';
import Button from '@/components/elements/base/button/Button';

const ButtonSoltIconDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="solid" color="default">
        <Icon icon="lucide:moon" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
      <Button variant="solid" color="contrast">
        <Icon icon="lucide:cpu" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
      <Button variant="solid" color="muted">
        <Icon icon="lucide:bell-dot" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
      <Button variant="solid" color="primary">
        <span>Button</span>
        <Icon icon="lucide:arrow-right" className="me-1 h-4 w-4" />
      </Button>
      <Button variant="solid" color="info">
        <Icon icon="fa:twitter" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
      <Button variant="solid" color="success">
        <Icon icon="cib:envato" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
      <Button variant="solid" color="warning">
        <Icon icon="ion:shapes" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
      <Button variant="solid" color="danger">
        <Icon icon="ph:heart-duotone" className="-ms-1 h-4 w-4" />
        <span>Button</span>
      </Button>
    </div>
  );
};

export default ButtonSoltIconDocs;
