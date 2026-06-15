const example = `
<Checkbox
  label="Option 1"
  color="danger"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
<Checkbox
  label="Option 2"
  color="danger"
  checked={optionSecond}
  onChange={() => {
    setOptionSecond(!optionSecond);
  }}
/>
<Checkbox
  label="Option 3"
  color="danger"
  checked={optionThird}
  onChange={() => {
    setOptionThird(!optionThird);
  }}
/>
`;

export default example;
