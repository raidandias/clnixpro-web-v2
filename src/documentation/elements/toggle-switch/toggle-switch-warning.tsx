import React, { useState, useEffect } from 'react';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const ToggleSwitchWarningDocs = () => {
  const [optionFirst, setOptionFirst] = useState(true);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <ToggleSwitch
          id="switch-warning"
          label="Enable Notifications"
          color="warning"
          checked={optionFirst}
          onChange={() => {
            setOptionFirst(!optionFirst);
          }}
        />
      </div>
    </div>
  );
};

export default ToggleSwitchWarningDocs;
