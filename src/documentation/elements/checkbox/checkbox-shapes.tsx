import React, { useState, useEffect } from 'react';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';

const CheckboxShapesDoc = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  const [optionSecond, setOptionSecond] = useState(false);
  const [optionThird, setOptionThird] = useState(false);
  const [optionFourth, setOptionFourth] = useState(false);
  const [optionFifth, setOptionFifth] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
    setOptionSecond(optionSecond);
    setOptionThird(optionThird);
    setOptionFourth(optionFourth);
    setOptionFifth(optionFifth);
  }, [
    optionFirst,
    optionSecond,
    optionThird,
    optionFourth,
    optionFifth,
    setOptionFirst,
    setOptionSecond,
    setOptionThird,
    setOptionFourth,
    setOptionFifth,
  ]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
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
      </div>
    </div>
  );
};

export default CheckboxShapesDoc;
