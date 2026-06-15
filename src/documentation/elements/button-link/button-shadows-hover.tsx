import React from 'react';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ButtonVariantsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="default"
        shadow="default"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="contrast"
        shadow="default"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="muted"
        shadow="default"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="primary"
        shadow="primary"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="info"
        shadow="info"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="success"
        shadow="success"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="warning"
        shadow="warning"
      >
        Button
      </ButtonLink>
      <ButtonLink
        href="#"
        variant="solid"
        shape="smooth"
        color="danger"
        shadow="danger"
      >
        Button
      </ButtonLink>
    </div>
  );
};

export default ButtonVariantsDocs;
