const example = `
import React, { useState, useEffect } from "react";
import Radio from "@/components/elements/form/radio/Radio";

const RadioState = () => {
  const [activeRadio, setActiveRadio] = useState("individual");
  useEffect(() => {
    setActiveRadio(activeRadio);
  }, [activeRadio, setActiveRadio]);
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <Radio
          label="Individual"
          color="default"
          checked={activeRadio === "individual"}
          onChange={() => {
            setActiveRadio("individual");
          }}
        />
        <Radio
          label="Company"
          color="default"
          checked={activeRadio === "company"}
          onChange={() => {
            setActiveRadio("company");
          }}
        />
        <Radio
          label="Non profit"
          color="default"
          checked={activeRadio === "non-profit"}
          onChange={() => {
            setActiveRadio("non-profit");
          }}
        />
        <Radio
          label="Other"
          color="default"
          checked={activeRadio === "other"}
          onChange={() => {
            setActiveRadio("other");
          }}
        />
      </div>
      <div className="mt-4">
        <div className="max-w-sm rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-2 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            Selected option
          </h5>
          <span className="font-medium text-muted-600 dark:text-muted-100">
            {activeRadio}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RadioState;
`;

export default example;
