import React from 'react';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ButtonColorsPastelDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="#" variant="pastel" color="default">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="contrast">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="muted">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="primary">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="info">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="success">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="warning">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" color="danger">
        Button
      </ButtonLink>
    </div>
  );
};

export default ButtonColorsPastelDocs;
