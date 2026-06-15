import React, { useState, useEffect } from 'react';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';

const DatepickerState = () => {
  const [datepickerState, setDatepickerState] = useState<Date>();
  useEffect(() => {
    setDatepickerState(datepickerState);
  }, [datepickerState]);
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <DatePicker
          label="Event date"
          placeholder="Pick a date"
          minDate={new Date()}
          onChange={(e) =>
            setDatepickerState(new Date((e.target as HTMLInputElement).value))
          }
        />
      </div>
      <div className="mt-4">
        <div className="max-w-lg rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-4 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            State
          </h5>
          <div className="grid grid-cols-1 gap-2">
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                <span className="font-semibold text-primary-500">
                  <pre>{JSON.stringify(datepickerState)}</pre>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatepickerState;
