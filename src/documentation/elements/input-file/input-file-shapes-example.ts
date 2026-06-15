const example = `
const url = "/api/upload";

<InputFile
  id="single-file-upload-curved"
  url={url}
  acceptedFileTypes={["image/png", "image/jpeg"]}
  maxFileSize={100}
  label="Max File Size: 1MB"
  labelAlt="Accepted File Types: png, jpeg"
  shape="curved"
  bordered
  color="default"
/>
`;

export default example;
