import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonSizesDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Button variant="solid" shape="smooth" size="sm">
        Button
      </Button>
      <Button variant="solid" shape="smooth" size="md">
        Button
      </Button>
      <Button variant="solid" shape="smooth" size="lg">
        Button
      </Button>
    </div>
  );
};

export default ButtonSizesDocs;
