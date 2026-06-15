const example = `
import React, { useState } from "react";
import Textarea from "@/components/elements/form/textarea/Textarea";

const TextareaState = () => {
  const [textareaState, setTextareaState] = useState<string>(
    "Some message that could be written inside the textarea..."
  );
  return (
    <div>
      <div className="grid max-w-xl grid-cols-1 gap-4 md:grid-cols-2">
        <Textarea
          value={textareaState}
          label="Notes"
          rows={4}
          placeholder="Write a quick note..."
          onChange={(e) => setTextareaState(e.target.value)}
        />
      </div>
    </div>
  );
};

export default TextareaState;
`;

export default example;
