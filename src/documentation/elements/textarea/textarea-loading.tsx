import React from 'react';
import Textarea from '@/components/elements/form/textarea/Textarea';

const TextareaLoadingDocs = () => {
  return (
    <div className="max-w-xs">
      <Textarea
        label="Notes"
        shape="smooth"
        rows={4}
        placeholder="Write a quick note..."
        loading
      ></Textarea>
    </div>
  );
};

export default TextareaLoadingDocs;
