const example = `
<Checkbox
  label="Option 1"
  color="warning"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
<Checkbox
  label="Option 2"
  color="warning"
  checked={optionSecond}
  onChange={() => {
    setOptionSecond(!optionSecond);
  }}
/>
<Checkbox
  label="Option 3"
  color="warning"
  checked={optionThird}
  onChange={() => {
    setOptionThird(!optionThird);
  }}
/>
`;

export default example;
