const example = `
const url = "/api/upload";

<InputFile
  id="multiple-file-upload"
  url={url}
  acceptedFileTypes={["image/png", "image/jpeg"]}
  maxFileSize={100}
  label="Max File Size: 1MB"
  labelAlt="Accepted File Types: png, jpeg"
  allowMultiple
  bordered
  color="default"
/>
`;

export default example;
