import React, { useState, useEffect } from 'react';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';

const CheckboxState = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  const [optionSecond, setOptionSecond] = useState(false);
  const [optionThird, setOptionThird] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
    setOptionSecond(optionSecond);
    setOptionThird(optionThird);
  }, [
    optionFirst,
    optionSecond,
    optionThird,
    setOptionFirst,
    setOptionSecond,
    setOptionThird,
  ]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <Checkbox
          id="option-1"
          label="Option 1"
          checked={optionFirst}
          onChange={() => {
            setOptionFirst(!optionFirst);
          }}
        />
        <Checkbox
          id="option-2"
          label="Option 2"
          checked={optionSecond}
          onChange={() => {
            setOptionSecond(!optionSecond);
          }}
        />
        <Checkbox
          id="option-3"
          label="Option 3"
          checked={optionThird}
          onChange={() => {
            setOptionThird(!optionThird);
          }}
        />
      </div>
      <div className="mt-4">
        <div className="max-w-lg rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-4 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            Checkbox State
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
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                Option 2:{' '}
                <span className="font-semibold text-primary-500">
                  {optionSecond ? 'true' : 'false'}
                </span>
              </span>
            </div>
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                Option 3:{' '}
                <span className="font-semibold text-primary-500">
                  {optionThird ? 'true' : 'false'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckboxState;
