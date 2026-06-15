const example = `
<ToggleSwitch
  id="switch-default"
  label="Enable Notifications"
  color="default"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
