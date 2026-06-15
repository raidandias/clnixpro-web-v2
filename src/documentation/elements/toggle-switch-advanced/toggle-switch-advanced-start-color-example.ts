const example = `
<AdvancedToggleSwitch
  id="switch-advanced-start-color"
  startIcon="ph:circles-four-duotone"
  endIcon="ph:circle-duotone"
  startColor="primary"
  endColor="default"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
