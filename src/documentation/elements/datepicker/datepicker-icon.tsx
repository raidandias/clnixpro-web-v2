import React from 'react';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';

const DatepickerIconDocs = () => {
  return (
    <div className="flex flex-col items-end gap-4 md:flex-row">
      <DatePicker
        label="Event date"
        shape="straight"
        icon="ion:calendar-outline"
        size="sm"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="rounded"
        icon="ion:calendar-outline"
        size="md"
        placeholder="Pick a date"
        minDate={new Date()}
      />
      <DatePicker
        label="Event date"
        shape="smooth"
        icon="ion:calendar-outline"
        size="lg"
        placeholder="Pick a date"
        minDate={new Date()}
      />
    </div>
  );
};

export default DatepickerIconDocs;
