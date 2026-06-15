import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonVariantsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="solid" shape="smooth" color="default" shadow="default">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="contrast" shadow="default">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="muted" shadow="default">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="primary" shadow="primary">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="info" shadow="info">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="success" shadow="success">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="warning" shadow="warning">
        Button
      </Button>
      <Button variant="solid" shape="smooth" color="danger" shadow="danger">
        Button
      </Button>
    </div>
  );
};

export default ButtonVariantsDocs;
