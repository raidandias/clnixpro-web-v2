const example = `
<ToggleSwitch
  id="switch-primary"
  label="Enable Notifications"
  color="primary"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
