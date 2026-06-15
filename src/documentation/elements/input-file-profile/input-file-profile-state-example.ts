const example = `
import React, { useState } from "react";
import InputFileProfile from "@/components/elements/form/input-file-profile/InputFileProfile";

const InputFileProfileState = () => {
  const [file, setFile] = useState("");
  const [fileTwo, setFileTwo] = useState("");
  return (
    <div className="flex w-full max-w-sm flex-wrap items-end gap-8">
      <InputFileProfile
        id="profile"
        value={file}
        preview={file}
        previewSize="lg"
        color="primary"
        onChange={(e) => {
          const files = (e.target as HTMLInputElement).files;
          setFile(files ? URL.createObjectURL(files[0]) : "");
        }}
        onRemoveFile={() => {
          setFile("");
        }}
      />

      <InputFileProfile
        id="profile-2"
        value={fileTwo}
        preview={fileTwo}
        previewSize="xl"
        color="success"
        onChange={(e) => {
          const files = (e.target as HTMLInputElement).files;
          setFileTwo(files ? URL.createObjectURL(files[0]) : "");
        }}
        onRemoveFile={() => {
          setFileTwo("");
        }}
      />
    </div>
  );
};

export default InputFileProfileState;
`;

export default example;
