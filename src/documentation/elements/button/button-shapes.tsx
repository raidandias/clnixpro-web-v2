import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonShapesDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="solid" shape="straight">
        Button
      </Button>
      <Button variant="solid" shape="rounded">
        Button
      </Button>
      <Button variant="solid" shape="smooth">
        Button
      </Button>
      <Button variant="solid" shape="curved">
        Button
      </Button>
      <Button variant="solid" shape="full">
        Button
      </Button>
    </div>
  );
};

export default ButtonShapesDocs;
