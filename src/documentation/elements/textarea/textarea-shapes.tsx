import React from 'react';
import Textarea from '@/components/elements/form/textarea/Textarea';

const TextareaShapesDocs = () => {
  return (
    <div className="grid max-w-xl grid-cols-1 gap-4 md:grid-cols-2">
      <Textarea
        label="Notes"
        shape="straight"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="rounded"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="smooth"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="curved"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
    </div>
  );
};

export default TextareaShapesDocs;
