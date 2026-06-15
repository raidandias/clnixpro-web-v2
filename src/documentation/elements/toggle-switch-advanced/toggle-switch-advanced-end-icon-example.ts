const example = `
<AdvancedToggleSwitch
  id="switch-advanced-end-icon"
  startIcon="ph:circle-duotone"
  endIcon="ph:check-circle-duotone"
  startColor="default"
  endColor="default"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
