const example = `
<ToggleSwitch
  id="switch-info"
  label="Enable Notifications"
  color="info"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
