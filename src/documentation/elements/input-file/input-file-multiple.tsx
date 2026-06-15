import React from 'react';
import InputFile from '@/components/elements/form/input-file/InputFile';

const InputFileMultipleDocs = () => {
  const url = '/api/upload';
  return (
    <div className="flex max-w-lg flex-wrap items-end gap-2">
      <InputFile
        id="multiple-file-upload"
        url={url}
        acceptedFileTypes={['image/png', 'image/jpeg']}
        maxFileSize={100}
        label="Max File Size: 1MB"
        labelAlt="Accepted File Types: png, jpeg"
        allowMultiple
        bordered
        color="default"
      />
    </div>
  );
};

export default InputFileMultipleDocs;
