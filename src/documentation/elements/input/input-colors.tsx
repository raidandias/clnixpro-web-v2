import React from 'react';
import Input from '@/components/elements/form/input/Input';

const InputColorDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        color="default"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        color="contrast"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        color="muted"
      />
      <Input
        label="Email Address"
        placeholder="Ex: Johndoe@mail.com"
        color="mutedContrast"
      />
    </div>
  );
};

export default InputColorDocs;
