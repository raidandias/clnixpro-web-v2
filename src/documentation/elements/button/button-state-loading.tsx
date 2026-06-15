import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonLoadingDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="solid" shape="smooth" color="default" loading>
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="primary" loading>
        Button
      </Button>
      <Button variant="pastel" shape="smooth" color="primary" loading>
        Button
      </Button>
      <Button variant="outlined" shape="smooth" color="primary" loading>
        Button
      </Button>
    </div>
  );
};

export default ButtonLoadingDocs;
