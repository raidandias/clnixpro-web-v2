const example = `
<Radio
  label="Individual"
  color="primary"
  checked={activeRadio === "individual"}
  onChange={() => {
    setActiveRadio("individual");
  }}
/>
<Radio
  label="Company"
  color="primary"
  checked={activeRadio === "company"}
  onChange={() => {
    setActiveRadio("company");
  }}
/>
<Radio
  label="Non profit"
  color="primary"
  checked={activeRadio === "non-profit"}
  onChange={() => {
    setActiveRadio("non-profit");
  }}
/>
<Radio
  label="Other"
  color="primary"
  checked={activeRadio === "other"}
  onChange={() => {
    setActiveRadio("other");
  }}
/>
`;

export default example;
