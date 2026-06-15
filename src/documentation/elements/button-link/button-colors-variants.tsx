import React from 'react';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ButtonVariantsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="#" variant="solid" shape="smooth" color="primary">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="pastel" shape="smooth" color="primary">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="outlined" shape="smooth" color="primary">
        Button
      </ButtonLink>
    </div>
  );
};

export default ButtonVariantsDocs;
