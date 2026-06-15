import React, { useState, useEffect } from 'react';
import AdvancedToggleSwitch from '@/components/elements/form/toggle-switch-advanced/AdvancedToggleSwitch';

const ToggleSwitchAdvancedStartColorDocs = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
  }, [optionFirst, setOptionFirst]);
  return (
    <div className="flex flex-wrap gap-6">
      <AdvancedToggleSwitch
        id="switch-advanced-1"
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
        startColor="primary"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-3"
        startIcon="ph:cloud-duotone"
        endIcon="ph:circle-duotone"
        startColor="info"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-4"
        startIcon="ph:check"
        endIcon="ph:circle-duotone"
        startColor="success"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-5"
        startIcon="ph:lightning-duotone"
        endIcon="ph:circle-duotone"
        startColor="warning"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />

      <AdvancedToggleSwitch
        id="switch-advanced-6"
        startIcon="ph:skull-duotone"
        endIcon="ph:circle-duotone"
        startColor="danger"
        endColor="default"
        checked={optionFirst}
        onChange={() => {
          setOptionFirst(!optionFirst);
        }}
      />
    </div>
  );
};

export default ToggleSwitchAdvancedStartColorDocs;
