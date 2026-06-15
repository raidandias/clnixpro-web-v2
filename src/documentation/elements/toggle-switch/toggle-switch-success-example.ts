const example = `
<ToggleSwitch
  id="switch-success"
  label="Enable Notifications"
  color="success"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
