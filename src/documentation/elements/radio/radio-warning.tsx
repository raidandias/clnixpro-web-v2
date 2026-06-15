import React, { useState, useEffect } from 'react';
import Radio from '@/components/elements/form/radio/Radio';

const RadioWarningDocs = () => {
  const [activeRadio, setActiveRadio] = useState('individual');
  useEffect(() => {
    setActiveRadio(activeRadio);
  }, [activeRadio, setActiveRadio]);
  return (
    <div className="flex flex-wrap gap-6">
      <Radio
        label="Individual"
        color="warning"
        checked={activeRadio === 'individual'}
        onChange={() => {
          setActiveRadio('individual');
        }}
      />
      <Radio
        label="Company"
        color="warning"
        checked={activeRadio === 'company'}
        onChange={() => {
          setActiveRadio('company');
        }}
      />
      <Radio
        label="Non profit"
        color="warning"
        checked={activeRadio === 'non-profit'}
        onChange={() => {
          setActiveRadio('non-profit');
        }}
      />
      <Radio
        label="Other"
        color="warning"
        checked={activeRadio === 'other'}
        onChange={() => {
          setActiveRadio('other');
        }}
      />
    </div>
  );
};

export default RadioWarningDocs;
