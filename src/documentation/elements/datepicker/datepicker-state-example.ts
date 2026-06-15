const example = `
import React, { useState, useEffect } from "react";
import DatePicker from "@/components/elements/form/datepicker/DatePicker";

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
    </div>
  );
};

export default DatepickerState;
`;

export default example;
