import React from 'react';
import Select from '@/components/elements/form/select/Select';

const SelectIconDocs = () => {
  return (
    <div className="flex flex-col items-end gap-4 md:flex-row">
      <Select
        label="Event type"
        shape="smooth"
        size="sm"
        icon="lucide:calendar-days"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="smooth"
        size="md"
        icon="lucide:calendar-days"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
      <Select
        label="Event type"
        shape="smooth"
        size="lg"
        icon="lucide:calendar-days"
        options={['Standard', 'Meeting', 'Call', 'Presentation', 'Other']}
      />
    </div>
  );
};

export default SelectIconDocs;
