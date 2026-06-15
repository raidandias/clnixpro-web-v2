const example = `
<Radio
  label="Individual"
  color="info"
  checked={activeRadio === "individual"}
  onChange={() => {
    setActiveRadio("individual");
  }}
/>
<Radio
  label="Company"
  color="info"
  checked={activeRadio === "company"}
  onChange={() => {
    setActiveRadio("company");
  }}
/>
<Radio
  label="Non profit"
  color="info"
  checked={activeRadio === "non-profit"}
  onChange={() => {
    setActiveRadio("non-profit");
  }}
/>
<Radio
  label="Other"
  color="info"
  checked={activeRadio === "other"}
  onChange={() => {
    setActiveRadio("other");
  }}
/>
`;

export default example;
