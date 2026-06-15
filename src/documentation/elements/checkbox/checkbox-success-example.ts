const example = `
<Checkbox
  label="Option 1"
  color="success"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
<Checkbox
  label="Option 2"
  color="success"
  checked={optionSecond}
  onChange={() => {
    setOptionSecond(!optionSecond);
  }}
/>
<Checkbox
  label="Option 3"
  color="success"
  checked={optionThird}
  onChange={() => {
    setOptionThird(!optionThird);
  }}
/>
`;

export default example;
