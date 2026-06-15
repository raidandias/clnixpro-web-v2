import React from 'react';
import Select from '@/components/elements/form/select/Select';

const SelectDisabledDocs = () => {
  return (
    <div className="flex flex-col items-end gap-4 md:flex-row">
      <Select
        label="Event type"
        shape="smooth"
        size="sm"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
        disabled
      />
      <Select
        label="Event type"
        shape="smooth"
        size="md"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
        disabled
      />
      <Select
        label="Event type"
        shape="smooth"
        size="lg"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
        disabled
      />
    </div>
  );
};

export default SelectDisabledDocs;
