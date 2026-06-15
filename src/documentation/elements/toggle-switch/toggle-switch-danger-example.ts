const example = `
<ToggleSwitch
  id="switch-danger"
  label="Enable Notifications"
  color="danger"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
