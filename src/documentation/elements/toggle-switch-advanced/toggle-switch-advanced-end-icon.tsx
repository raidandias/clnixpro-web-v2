import React, { useState, useEffect } from 'react';
import AdvancedToggleSwitch from '@/components/elements/form/toggle-switch-advanced/AdvancedToggleSwitch';

const ToggleSwitchAdvancedEndIconDocs = () => {
  const [optionFirst, setOptionFirst] = useState(true);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div className="flex flex-wrap gap-6">
      <AdvancedToggleSwitch
        id="switch-advanced-1"
        startIcon="ph:circle-duotone"
        endIcon="ph:check-circle-duotone"
        startColor="default"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-2"
        startIcon="ph:circle-duotone"
        endIcon="ph:moon-duotone"
        startColor="default"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-3"
        startIcon="ph:circle-duotone"
        endIcon="ph:fire-duotone"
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

export default ToggleSwitchAdvancedEndIconDocs;
