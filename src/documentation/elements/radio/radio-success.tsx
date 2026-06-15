import React, { useState, useEffect } from 'react';
import Radio from '@/components/elements/form/radio/Radio';

const RadioSuccessDocs = () => {
  const [activeRadio, setActiveRadio] = useState('individual');
  useEffect(() => {
    setActiveRadio(activeRadio);
  }, [activeRadio, setActiveRadio]);
  return (
    <div className="flex flex-wrap gap-6">
      <Radio
        label="Individual"
        color="success"
        checked={activeRadio === 'individual'}
        onChange={() => {
          setActiveRadio('individual');
        }}
      />
      <Radio
        label="Company"
        color="success"
        checked={activeRadio === 'company'}
        onChange={() => {
          setActiveRadio('company');
        }}
      />
      <Radio
        label="Non profit"
        color="success"
        checked={activeRadio === 'non-profit'}
        onChange={() => {
          setActiveRadio('non-profit');
        }}
      />
      <Radio
        label="Other"
        color="success"
        checked={activeRadio === 'other'}
        onChange={() => {
          setActiveRadio('other');
        }}
      />
    </div>
  );
};

export default RadioSuccessDocs;
