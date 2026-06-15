const example = `
<Radio
  label="Individual"
  color="danger"
  checked={activeRadio === "individual"}
  onChange={() => {
    setActiveRadio("individual");
  }}
/>
<Radio
  label="Company"
  color="danger"
  checked={activeRadio === "company"}
  onChange={() => {
    setActiveRadio("company");
  }}
/>
<Radio
  label="Non profit"
  color="danger"
  checked={activeRadio === "non-profit"}
  onChange={() => {
    setActiveRadio("non-profit");
  }}
/>
<Radio
  label="Other"
  color="danger"
  checked={activeRadio === "other"}
  onChange={() => {
    setActiveRadio("other");
  }}
/>
`;

export default example;
