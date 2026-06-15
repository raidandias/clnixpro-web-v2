const example = `
import React, { useState, useEffect } from "react";
import Input from "@/components/elements/form/input/Input";

const InputState = () => {
  const [inputState, setInputState] = useState<string>("John Doe");
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <Input
          label="Username"
          placeholder="Ex: John the Great"
          value={inputState}
          onChange={(e) => setInputState(e.target.value)}
        />
      </div>
    </div>
  );
};

export default InputState;
`;

export default example;
