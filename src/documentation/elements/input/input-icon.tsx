import React from 'react';
import Input from '@/components/elements/form/input/Input';

const InputIconDocs = () => {
  return (
    <div className="flex flex-col items-end gap-4 md:flex-row">
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        shape="smooth"
        size="sm"
        icon="lucide:mail"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        shape="smooth"
        size="md"
        icon="lucide:mail"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        shape="smooth"
        size="lg"
        icon="lucide:mail"
      />
    </div>
  );
};

export default InputIconDocs;
