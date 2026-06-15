import React from 'react';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';

const DatepickerShapesDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <DatePicker
        label="Event date"
        shape="straight"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="rounded"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="smooth"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="curved"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="full"
        placeholder="Pick a date"
        minDate={new Date()}
      />
    </div>
  );
};

export default DatepickerShapesDocs;
