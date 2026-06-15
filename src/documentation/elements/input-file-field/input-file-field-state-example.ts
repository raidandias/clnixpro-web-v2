const example = `
import React, { useState } from "react";
import InputFileField from "@/components/elements/form/input-file-field/InputFileField";

const InputFileFieldState = () => {
  const [file, setFile] = useState('');
  return (
    <div className="flex w-full max-w-sm flex-wrap items-end gap-2">
      <InputFileField
        id="fileAttachment"
        label="Attach File"
        value={file}
        onChange={(e) => {
          const files = (e.target as HTMLInputElement).files;
          setFile(files ? files[0].name : "");
        }}
      />
    </div>
  );
};

export default InputFileFieldState;
`;

export default example;
