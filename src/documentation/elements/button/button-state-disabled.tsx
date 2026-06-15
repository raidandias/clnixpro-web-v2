import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonDisabledDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="solid" shape="smooth" color="default" disabled>
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="primary" disabled>
        Button
      </Button>
      <Button variant="pastel" shape="smooth" color="primary" disabled>
        Button
      </Button>
      <Button variant="outlined" shape="smooth" color="primary" disabled>
        Button
      </Button>
    </div>
  );
};

export default ButtonDisabledDocs;
