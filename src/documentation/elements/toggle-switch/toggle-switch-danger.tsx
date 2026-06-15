import React, { useState, useEffect } from 'react';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const ToggleSwitchDangerDocs = () => {
  const [optionFirst, setOptionFirst] = useState(true);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <ToggleSwitch
          id="switch-danger"
          label="Enable Notifications"
          color="danger"
          checked={optionFirst}
          onChange={() => {
            setOptionFirst(!optionFirst);
          }}
        />
      </div>
    </div>
  );
};

export default ToggleSwitchDangerDocs;
