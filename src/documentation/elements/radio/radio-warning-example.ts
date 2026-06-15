const example = `
<Radio
  label="Individual"
  color="warning"
  checked={activeRadio === "individual"}
  onChange={() => {
    setActiveRadio("individual");
  }}
/>
<Radio
  label="Company"
  color="warning"
  checked={activeRadio === "company"}
  onChange={() => {
    setActiveRadio("company");
  }}
/>
<Radio
  label="Non profit"
  color="warning"
  checked={activeRadio === "non-profit"}
  onChange={() => {
    setActiveRadio("non-profit");
  }}
/>
<Radio
  label="Other"
  color="warning"
  checked={activeRadio === "other"}
  onChange={() => {
    setActiveRadio("other");
  }}
/>
`;

export default example;
