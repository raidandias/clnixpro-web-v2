const example = `
<AdvancedToggleSwitch
  id="switch-advanced-end-color"
  startIcon="ph:circle-duotone"
  endIcon="ph:check-circle-duotone"
  startColor="default"
  endColor="primary"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
