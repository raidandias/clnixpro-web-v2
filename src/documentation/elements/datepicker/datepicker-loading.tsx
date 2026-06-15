import React from 'react';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';

const DatepickerLoadingDocs = () => {
  return (
    <div className="flex flex-col items-end gap-4 md:flex-row">
      <DatePicker
        label="Event date"
        shape="straight"
        size="sm"
        placeholder="Pick a date"
        minDate={new Date()}
        loading
      />
      <DatePicker
        label="Event date"
        shape="rounded"
        size="md"
        placeholder="Pick a date"
        minDate={new Date()}
        loading
      />
      <DatePicker
        label="Event date"
        shape="smooth"
        size="lg"
        placeholder="Pick a date"
        minDate={new Date()}
        loading
      />
    </div>
  );
};

export default DatepickerLoadingDocs;
