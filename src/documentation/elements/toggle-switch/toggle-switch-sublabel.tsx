import React, { useState, useEffect } from 'react';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const ToggleSwitchSublabelDocs = () => {
  const [optionFirst, setOptionFirst] = useState(true);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div className="flex flex-wrap gap-6">
      <ToggleSwitch
        id="switch-sublabel"
        label="Notifications"
        sublabel="Receive general notifications"
        color="primary"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />
    </div>
  );
};

export default ToggleSwitchSublabelDocs;
