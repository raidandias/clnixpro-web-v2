const example = `
<ToggleSwitch
  id="switch-sublabel"
  label="Notifications"
  sublabel="Receive general notifications"
  color="primary"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
`;

export default example;
