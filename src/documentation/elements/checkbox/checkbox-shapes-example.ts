const example = `
<Checkbox
  label="Option 1"
  shape="straight"
  checked={optionFirst}
  onChange={() => {
    setOptionFirst(!optionFirst);
  }}
/>
<Checkbox
  label="Option 2"
  shape="rounded"
  checked={optionSecond}
  onChange={() => {
    setOptionSecond(!optionSecond);
  }}
/>
<Checkbox
  label="Option 3"
  shape="smooth"
  checked={optionThird}
  onChange={() => {
    setOptionThird(!optionThird);
  }}
/>
<Checkbox
  label="Option 4"
  shape="curved"
  checked={optionFourth}
  onChange={() => {
    setOptionFourth(!optionFourth);
  }}
/>
<Checkbox
  label="Option 5"
  shape="full"
  checked={optionFifth}
  onChange={() => {
    setOptionFifth(!optionFifth);
  }}
/>
`;

export default example;
