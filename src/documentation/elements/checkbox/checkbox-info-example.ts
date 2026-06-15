const example = `
<Checkbox
  label="Option 1"
  color="info"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
<Checkbox
  label="Option 2"
  color="info"
  checked={optionSecond}
  onChange={() => {
    setOptionSecond(!optionSecond);
  }}
/>
<Checkbox
  label="Option 3"
  color="info"
  checked={optionThird}
  onChange={() => {
    setOptionThird(!optionThird);
  }}
/>
`;

export default example;
