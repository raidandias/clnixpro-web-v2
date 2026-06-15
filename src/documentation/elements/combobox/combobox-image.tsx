import React, { useState } from 'react';
import ComboBox from '@/components/elements/form/combobox/ComboBox';

const people = [
  { name: 'Wade Cooper', image: '/img/avatars/3.svg' },
  { name: 'Arlene Mccoy', image: '/img/avatars/24.svg' },
  { name: 'Devon Webb', image: '/img/avatars/16.svg' },
  { name: 'Tom Cook', image: '/img/avatars/15.svg' },
  { name: 'Tanya Fox', image: '/img/avatars/2.svg' },
  { name: 'Hellen Schmidt', image: '/img/avatars/25.svg' },
];

const ComboboxImageDocs = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div>
      <div className="flex w-full flex-col items-end gap-4 md:flex-row">
        <ComboBox
          selected={selectedUser}
          setSelected={setSelectedUser}
          items={people}
          shape="smooth"
          label="Select user"
          size="sm"
          classNames="z-[4]"
        ></ComboBox>
        <ComboBox
          selected={selectedUser}
          setSelected={setSelectedUser}
          items={people}
          shape="smooth"
          label="Select user"
          size="md"
          classNames="z-[3]"
        ></ComboBox>
        <ComboBox
          selected={selectedUser}
          setSelected={setSelectedUser}
          items={people}
          shape="smooth"
          label="Select user"
          size="lg"
          classNames="z-[2]"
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

export default ComboboxImageDocs;
