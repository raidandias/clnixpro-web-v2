import React from 'react';
import Select from '@/components/elements/form/select/Select';

const SelectShapesDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <Select
        label="Event type"
        shape="straight"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="rounded"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="smooth"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="curved"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="full"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
    </div>
  );
};

export default SelectShapesDocs;
