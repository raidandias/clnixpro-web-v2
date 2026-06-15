import React, { useState } from 'react';
import ComboBox from '@/components/elements/form/combobox/ComboBox';

const companies = [
  { name: 'Industry', icon: 'ph:factory-duotone' },
  { name: 'Agency', icon: 'ph:buildings-duotone' },
  { name: 'Logistics', icon: 'ph:warehouse-duotone' },
  { name: 'Commerce', icon: 'ph:storefront-duotone' },
  { name: 'Shipping', icon: 'ph:boat-duotone' },
];

const ComboboxIconDocs = () => {
  const [selectedCompany, setSelectedCompany] = useState(companies[0]);
  return (
    <div>
      <div className="flex w-full flex-col items-end gap-4 md:flex-row">
        <ComboBox
          selected={selectedCompany}
          setSelected={setSelectedCompany}
          items={companies}
          shape="smooth"
          label="Company type"
          size="sm"
          classNames="z-[4]"
        ></ComboBox>
        <ComboBox
          selected={selectedCompany}
          setSelected={setSelectedCompany}
          items={companies}
          shape="smooth"
          label="Company type"
          size="md"
          classNames="z-[3]"
        ></ComboBox>
        <ComboBox
          selected={selectedCompany}
          setSelected={setSelectedCompany}
          items={companies}
          shape="smooth"
          label="Company type"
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
                  <pre>{JSON.stringify(selectedCompany)}</pre>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComboboxIconDocs;
