const example = `
<Checkbox
  label="Option 1"
  color="primary"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
<Checkbox
  label="Option 2"
  color="primary"
  checked={optionSecond}
  onChange={() => {
    setOptionSecond(!optionSecond);
  }}
/>
<Checkbox
  label="Option 3"
  color="primary"
  checked={optionThird}
  onChange={() => {
    setOptionThird(!optionThird);
  }}
/>
`;

export default example;
