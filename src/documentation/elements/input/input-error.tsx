import React from 'react';
import Input from '@/components/elements/form/input/Input';

const InputErrorDocs = () => {
  return (
    <div className="flex flex-col items-end gap-4 md:flex-row">
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        shape="smooth"
        size="sm"
        icon="lucide:mail"
        error="Please enter a valid email address"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        shape="smooth"
        size="md"
        icon="lucide:mail"
        error="Please enter a valid email address"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        shape="smooth"
        size="lg"
        icon="lucide:mail"
        error="Please enter a valid email address"
      />
    </div>
  );
};

export default InputErrorDocs;
