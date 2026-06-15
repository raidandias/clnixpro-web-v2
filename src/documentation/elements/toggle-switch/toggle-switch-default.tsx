import React, { useState, useEffect } from 'react';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const ToggleSwitchDefaultDocs = () => {
  const [optionFirst, setOptionFirst] = useState(true);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <ToggleSwitch
          id="switch-default"
          label="Enable Notifications"
          color="default"
          checked={optionFirst}
          onChange={() => {
            setOptionFirst(!optionFirst);
          }}
        />
      </div>
    </div>
  );
};

export default ToggleSwitchDefaultDocs;
