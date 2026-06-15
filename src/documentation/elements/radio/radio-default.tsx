import React, { useState, useEffect } from 'react';
import Radio from '@/components/elements/form/radio/Radio';

const RadioDefaultDocs = () => {
  const [activeRadio, setActiveRadio] = useState('individual');
  useEffect(() => {
    setActiveRadio(activeRadio);
  }, [activeRadio, setActiveRadio]);
  return (
    <div className="flex flex-wrap gap-6">
      <Radio
        label="Individual"
        color="default"
        checked={activeRadio === 'individual'}
        onChange={() => {
          setActiveRadio('individual');
        }}
      />
      <Radio
        label="Company"
        color="default"
        checked={activeRadio === 'company'}
        onChange={() => {
          setActiveRadio('company');
        }}
      />
      <Radio
        label="Non profit"
        color="default"
        checked={activeRadio === 'non-profit'}
        onChange={() => {
          setActiveRadio('non-profit');
        }}
      />
      <Radio
        label="Other"
        color="default"
        checked={activeRadio === 'other'}
        onChange={() => {
          setActiveRadio('other');
        }}
      />
    </div>
  );
};

export default RadioDefaultDocs;
