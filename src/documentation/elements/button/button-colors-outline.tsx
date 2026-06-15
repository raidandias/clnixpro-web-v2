import React from 'react';
import Button from '@/components/elements/base/button/Button';

const ButtonColorsOutlinedDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outlined" color="default">
        Button
      </Button>
      <Button variant="outlined" color="contrast">
        Button
      </Button>
      <Button variant="outlined" color="muted">
        Button
      </Button>
      <Button variant="outlined" color="primary">
        Button
      </Button>
      <Button variant="outlined" color="info">
        Button
      </Button>
      <Button variant="outlined" color="success">
        Button
      </Button>
      <Button variant="outlined" color="warning">
        Button
      </Button>
      <Button variant="outlined" color="danger">
        Button
      </Button>
    </div>
  );
};

export default ButtonColorsOutlinedDocs;
