import React from 'react';
import Select from '@/components/elements/form/select/Select';

const SelectColorsDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
      <Select
        label="Event type"
        shape="smooth"
        color="default"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="smooth"
        color="contrast"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="smooth"
        color="muted"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="smooth"
        color="mutedContrast"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
    </div>
  );
};

export default SelectColorsDocs;
