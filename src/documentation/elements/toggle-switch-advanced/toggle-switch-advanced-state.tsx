import React, { useState, useEffect } from 'react';
import AdvancedToggleSwitch from '@/components/elements/form/toggle-switch-advanced/AdvancedToggleSwitch';

const ToggleSwitchAdvancedState = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <AdvancedToggleSwitch
          id="switch-advanced-1"
          startIcon="icon-park-solid:sun-one"
          endIcon="icon-park-solid:moon"
          startColor="default"
          endColor="default"
          className="!text-yellow-400"
          checked={optionFirst}
          onChange={() => {
            setOptionFirst(!optionFirst);
          }}
        />
      </div>
      <div className="mt-4">
        <div className="max-w-lg rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-4 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            Switch State
          </h5>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                Option 1:{' '}
                <span className="font-semibold text-primary-500">
                  {optionFirst ? 'true' : 'false'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToggleSwitchAdvancedState;
