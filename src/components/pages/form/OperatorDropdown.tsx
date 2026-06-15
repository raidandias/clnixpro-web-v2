import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import Dropdown from '@/components/elements/base/dropdown/Dropdown';

const OperatorDropdown = () => {
  const [operator, setOperator] = useState('equal-to');
  const [operatorIcon, setOperatorIcon] = useState('lucide:equal');
  useEffect(() => {
    switch (operator) {
      case 'equal-to':
        setOperatorIcon('lucide:equal');
        break;
      case 'not-equal-to':
        setOperatorIcon('lucide:equal-not');
        break;
      case 'higher-than':
        setOperatorIcon('lucide:chevron-right');
        break;
      case 'lower-than':
        setOperatorIcon('lucide:chevron-left');
        break;
      default:
        setOperatorIcon('lucide:equal');
        break;
    }
  }, [operator]);
  return (
    <Dropdown
      title=""
      orientation="end"
      toggleIcon={operatorIcon}
      toggleClassNames="h-10 w-10 flex items-center justify-center bg-white dark:bg-muted-900 rounded-lg transition-colors duration-300 [&>svg]:text-primary-500 [&>svg]:h-5 [&>svg]:w-5"
      indicator={false}
    >
      <div className="p-2">
        <div
          role="button"
          className={`flex cursor-pointer items-center gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900`}
          onClick={() => setOperator('equal-to')}
        >
          <Icon icon="lucide:equal" className="h-5 w-5 text-muted-500" />
          <span className="text-sm text-muted-800 dark:text-muted-100">
            Equal to
          </span>
        </div>
        <div
          role="button"
          className={`flex cursor-pointer items-center gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900`}
          onClick={() => setOperator('not-equal-to')}
        >
          <Icon icon="lucide:equal-not" className="h-5 w-5 text-muted-500" />
          <span className="text-sm text-muted-800 dark:text-muted-100">
            Not equal to
          </span>
        </div>
        <div
          role="button"
          className={`flex cursor-pointer items-center gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900`}
          onClick={() => setOperator('higher-than')}
        >
          <Icon
            icon="lucide:chevron-right"
            className="h-5 w-5 text-muted-500"
          />
          <span className="text-sm text-muted-800 dark:text-muted-100">
            Higher than
          </span>
        </div>
        <div
          role="button"
          className={`flex cursor-pointer items-center gap-3.5 rounded-lg px-4 py-2.5 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900`}
          onClick={() => setOperator('lower-than')}
        >
          <Icon icon="lucide:chevron-left" className="h-5 w-5 text-muted-500" />
          <span className="text-sm text-muted-800 dark:text-muted-100">
            Lower than
          </span>
        </div>
      </div>
    </Dropdown>
  );
};

export default OperatorDropdown;
