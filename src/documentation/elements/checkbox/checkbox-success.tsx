import React, { useState, useEffect } from 'react';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';

const CheckboxSuccessDocs = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  const [optionSecond, setOptionSecond] = useState(false);
  const [optionThird, setOptionThird] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
    setOptionSecond(optionSecond);
    setOptionThird(optionThird);
  }, [
    optionFirst,
    optionSecond,
    optionThird,
    setOptionFirst,
    setOptionSecond,
    setOptionThird,
  ]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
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
      </div>
    </div>
  );
};

export default CheckboxSuccessDocs;
