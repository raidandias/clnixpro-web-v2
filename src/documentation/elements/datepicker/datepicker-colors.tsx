import React from 'react';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';

const DatepickerColorDocs = () => {
  return (
    <div className="grid max-w-xl grid-cols-1 gap-4 md:grid-cols-2">
      <DatePicker
        label="Event date"
        shape="smooth"
        color="default"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="smooth"
        color="contrast"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="smooth"
        color="muted"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="smooth"
        color="mutedContrast"
        placeholder="Pick a date"
        minDate={new Date()}
      />
    </div>
  );
};

export default DatepickerColorDocs;
