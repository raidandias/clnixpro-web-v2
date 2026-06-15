import React, { useState } from 'react';
import ComboBox from '@/components/elements/form/combobox/ComboBox';

const people = [
  { name: 'Wade Cooper' },
  { name: 'Arlene Mccoy' },
  { name: 'Devon Webb' },
  { name: 'Tom Cook' },
  { name: 'Tanya Fox' },
  { name: 'Hellen Schmidt' },
];

const ComboboxState = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <ComboBox
          selected={selectedUser}
          setSelected={setSelectedUser}
          items={people}
          label="Search user"
          classNames="z-[4]"
        ></ComboBox>
      </div>
      <div className="mt-4">
        <div className="max-w-lg rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-4 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            State
          </h5>
          <div className="grid grid-cols-1 gap-2">
            <div className="overflow-x-auto text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                <span className="font-semibold text-primary-500">
                  <pre>{JSON.stringify(selectedUser)}</pre>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComboboxState;
