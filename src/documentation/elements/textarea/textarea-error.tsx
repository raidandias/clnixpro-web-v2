import React from 'react';
import Textarea from '@/components/elements/form/textarea/Textarea';

const TextareaErrorDocs = () => {
  return (
    <div className="max-w-xs">
      <Textarea
        label="Notes"
        shape="smooth"
        rows={4}
        placeholder="Write a quick note..."
        error="Please enter a valid comment"
      ></Textarea>
    </div>
  );
};

export default TextareaErrorDocs;
