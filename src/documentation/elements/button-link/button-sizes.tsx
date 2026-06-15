import React from 'react';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ButtonSizesDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <ButtonLink href="#" variant="solid" shape="smooth" size="sm">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="solid" shape="smooth" size="md">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="solid" shape="smooth" size="lg">
        Button
      </ButtonLink>
    </div>
  );
};

export default ButtonSizesDocs;
