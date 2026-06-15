const example = `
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
`;

export default example;
