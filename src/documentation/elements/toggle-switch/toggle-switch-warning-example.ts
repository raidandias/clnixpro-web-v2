const example = `
<ToggleSwitch
  id="switch-warning"
  label="Enable Notifications"
  color="warning"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
