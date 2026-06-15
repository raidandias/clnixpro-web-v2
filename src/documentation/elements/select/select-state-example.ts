const example = `
import React, { useState } from "react";
import Select from "@/components/elements/form/select/Select";

const SelectState = () => {
  const [selectState, setSelectState] = useState<string>("standard");
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <Select
          label="Event type"
          value={selectState}
          options={[
            {
              label: "Standard",
              value: "standard",
            },
            {
              label: "Meeting",
              value: "meeting",
            },
            {
              label: "Call",
              value: "call",
            },
            {
              label: "Presentation",
              value: "presentation",
            },
            {
              label: "Other",
              value: "other",
            },
          ]}
          onChange={(e) => setSelectState(e.target.value)}
        />
      </div>
    </div>
  );
};

export default SelectState;
`;

export default example;
