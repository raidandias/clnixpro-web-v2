import React from 'react';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ButtonShapesDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="#" variant="solid" shape="straight">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="solid" shape="rounded">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="solid" shape="smooth">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="solid" shape="curved">
        Button
      </ButtonLink>
      <ButtonLink href="#" variant="solid" shape="full">
        Button
      </ButtonLink>
    </div>
  );
};

export default ButtonShapesDocs;
