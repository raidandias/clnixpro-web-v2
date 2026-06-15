import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonColorsPastelDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="pastel" color="default">
        Button
      </Button>
      <Button variant="pastel" color="contrast">
        Button
      </Button>
      <Button variant="pastel" color="muted">
        Button
      </Button>
      <Button variant="pastel" color="primary">
        Button
      </Button>
      <Button variant="pastel" color="info">
        Button
      </Button>
      <Button variant="pastel" color="success">
        Button
      </Button>
      <Button variant="pastel" color="warning">
        Button
      </Button>
      <Button variant="pastel" color="danger">
        Button
      </Button>
    </div>
  );
};

export default ButtonColorsPastelDocs;
