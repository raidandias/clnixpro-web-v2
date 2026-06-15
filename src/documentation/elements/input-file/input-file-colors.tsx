import React from 'react';
import InputFile from '@/components/elements/form/input-file/InputFile';

const InputFIleColorsDocs = () => {
  const url = '/api/upload';
  return (
    <div className="max-x-5xl grid grid-cols-1 gap-6 md:grid-cols-2">
      <InputFile
        id="single-file-upload-straight"
        url={url}
        acceptedFileTypes={['image/png', 'image/jpeg']}
        maxFileSize={100}
        label="Max File Size: 1MB"
        labelAlt="Accepted File Types: png, jpeg"
        bordered
        color="default"
      />
      <InputFile
        id="single-file-upload-rounded"
        url={url}
        acceptedFileTypes={['image/png', 'image/jpeg']}
        maxFileSize={100}
        label="Max File Size: 1MB"
        labelAlt="Accepted File Types: png, jpeg"
        bordered
        color="contrast"
      />
      <InputFile
        id="single-file-upload-smooth"
        url={url}
        acceptedFileTypes={['image/png', 'image/jpeg']}
        maxFileSize={100}
        label="Max File Size: 1MB"
        labelAlt="Accepted File Types: png, jpeg"
        bordered
        color="muted"
      />
      <InputFile
        id="single-file-upload-curved"
        url={url}
        acceptedFileTypes={['image/png', 'image/jpeg']}
        maxFileSize={100}
        label="Max File Size: 1MB"
        labelAlt="Accepted File Types: png, jpeg"
        bordered
        color="mutedContrast"
      />
    </div>
  );
};

export default InputFIleColorsDocs;
