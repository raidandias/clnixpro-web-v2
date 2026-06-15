import React from 'react';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ButtonColorsOutlinedDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="#" variant="outlined" color="default">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="contrast">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="muted">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="primary">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="info">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="success">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="warning">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" color="danger">
        Button
      </ButtonLink>
    </div>
  );
};

export default ButtonColorsOutlinedDocs;
