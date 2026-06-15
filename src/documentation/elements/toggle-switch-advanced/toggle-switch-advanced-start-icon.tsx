import React, { useState, useEffect } from 'react';
import AdvancedToggleSwitch from '@/components/elements/form/toggle-switch-advanced/AdvancedToggleSwitch';

const ToggleSwitchAdvancedStartIconDocs = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div className="flex flex-wrap gap-6">
      <AdvancedToggleSwitch
        id="switch-advanced-start-icon"
        startIcon="ph:circles-four-duotone"
        endIcon="ph:circle-duotone"
        startColor="default"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-2"
        startIcon="ph:robot-duotone"
        endIcon="ph:circle-duotone"
        startColor="default"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-3"
        startIcon="ph:lightning-duotone"
        endIcon="ph:circle-duotone"
        startColor="default"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />
    </div>
  );
};

export default ToggleSwitchAdvancedStartIconDocs;
