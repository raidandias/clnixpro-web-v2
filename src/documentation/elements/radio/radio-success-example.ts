const example = `
<Radio
  label="Individual"
  color="success"
  checked={activeRadio === "individual"}
  onChange={() => {
    setActiveRadio("individual");
  }}
/>
<Radio
  label="Company"
  color="success"
  checked={activeRadio === "company"}
  onChange={() => {
    setActiveRadio("company");
  }}
/>
<Radio
  label="Non profit"
  color="success"
  checked={activeRadio === "non-profit"}
  onChange={() => {
    setActiveRadio("non-profit");
  }}
/>
<Radio
  label="Other"
  color="success"
  checked={activeRadio === "other"}
  onChange={() => {
    setActiveRadio("other");
  }}
/>
`;

export default example;
