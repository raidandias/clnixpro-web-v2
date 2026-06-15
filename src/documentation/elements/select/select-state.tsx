import React, { useState } from 'react';
import Select from '@/components/elements/form/select/Select';

const SelectState = () => {
  const [selectState, setSelectState] = useState<string>('standard');
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <Select
          label="Event type"
          value={selectState}
          options={[
            {
              label: 'Standard',
              value: 'standard',
            },
            {
              label: 'Meeting',
              value: 'meeting',
            },
            {
              label: 'Call',
              value: 'call',
            },
            {
              label: 'Presentation',
              value: 'presentation',
            },
            {
              label: 'Other',
              value: 'other',
            },
          ]}
          onChange={(e) => setSelectState(e.target.value)}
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
                  <pre>{JSON.stringify(selectState)}</pre>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectState;
