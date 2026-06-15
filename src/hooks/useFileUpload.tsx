import type { CreateFileOutputDto } from "@/sdk/files";
import { useState } from "react";

const useFileUpload = (initialPath: string) => {
  const [fileData, setFileData] = useState<CreateFileOutputDto[]>([]);
  const [fileUrl, setFileUrl] = useState(initialPath);

  const handleFileUpload = (payload: CreateFileOutputDto[]) => {
    if (payload.length > 0) {
      const newFile = payload[0]?.path ?? '';
      setFileData(payload);
      setFileUrl(newFile);
    }
  };

  return {
    fileData,
    fileUrl,
    handleFileUpload,
  };
};
