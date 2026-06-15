'use client';
import React, {
  useState,
  type ChangeEvent,
  useRef,
  useEffect,
  useCallback,
} from 'react';
import { Icon } from '@iconify/react';

import Button from '@/components/elements/base/button/Button';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Progress from '@/components/elements/base/progress/Progress';
import { fileAPI } from '@/sdk/api';

import { type AxiosProgressEvent, type AxiosRequestConfig } from 'axios';
import type { CreateFileOutputDto } from '@/sdk/files';

interface InputFileProps {
  id: string;
  acceptedFileTypes?: string[] | null;
  url?: string;
  maxFileSize?: number;
  allowMultiple?: boolean;
  label?: string;
  labelAlt?: string;
  shape?: 'straight' | 'rounded' | 'smooth' | 'curved' | 'full';
  color?:
    | 'default'
    | 'contrast'
    | 'muted'
    | 'mutedContrast'
    | 'primary'
    | 'info'
    | 'success'
    | 'warning'
    | 'danger'
    | 'none';
  bordered?: boolean;
  spaced?: boolean;
  onFileUpload?: (payload: CreateFileOutputDto[]) => void;
}

export default function InputFile(props: InputFileProps) {
  const {
    id,
    acceptedFileTypes,
    maxFileSize = 5,
    allowMultiple = false,
    label = '',
    labelAlt = '',
    shape = 'smooth',
    color = 'contrast',
    bordered = false,
    spaced = true,
    onFileUpload = () => [],
  } = props;

  const MAX_FILE_BYTES = maxFileSize * 1024 * 1024; // MB to bytes

  const [fileProgress, setFileProgress] = useState<{ [key: string]: number }>(
    {},
  );
  const [fileStatus, setFileStatus] = useState<{ [key: string]: string }>({});
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const [uploadedFiles, setUploadedFiles] = useState<CreateFileOutputDto[]>([]);

  const isError = Object.values(fileStatus).some(
    (status) => status !== 'Uploaded',
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    onFileUpload(uploadedFiles);
  }, [uploadedFiles]);

  const resetUploader = () => {
    setFileProgress({});
    setFileStatus({});
    setUploadError(null);
    setUploadSuccess(false);
    setUploadedFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const fileSelectedHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setUploadError(null); // reset the upload error when a new file is selected
    if (event.target.files) {
      const files = Array.from(event.target.files);
      let isValid = true; // Flag to check if all files are valid
      const fileErrors: { [key: string]: string } = {};

      for (const file of files) {
        if (file.size > MAX_FILE_BYTES) {
          fileErrors[file.name] = `File size cannot exceed ${maxFileSize} MB`;
          isValid = false;
        }
        if (acceptedFileTypes && !acceptedFileTypes.includes(file.type)) {
          fileErrors[file.name] =
            'File type not accepted. Accepted types: ' +
            acceptedFileTypes.join(', ');
          isValid = false;
        }
      }

      if (!isValid) {
        setFileStatus(fileErrors);
      } else {
        files.forEach((file) => {
          setFileProgress((prev) => ({ ...prev, [file.name]: 0 }));
          fileUploadHandlerSdk(file);
        });
      }
    }
  };

  const fileUploadHandlerSdk = async (file: File) => {
    try {
      // Cria um novo FormData e adiciona o arquivo
      const formData = new FormData();
      formData.append('uploads', file);

      // Configura as opções de upload, incluindo o cabeçalho de autorização e a lógica de progresso
      const config: AxiosRequestConfig = {
        onUploadProgress: (progressEvent: AxiosProgressEvent) => {
          if (progressEvent.total) {
            const progress = Math.round(
              (progressEvent.loaded / progressEvent.total) * 100,
            );
            setFileProgress((prev) => ({ ...prev, [file.name]: progress }));
          }
        },
      };

      const fileUpload = await fileAPI.fileControllerCreate(
        'e157951f-0830-4023-8d00-3c5639780a12',
        file.name,
        file,
        undefined,
        config,
      );

      const responseData = fileUpload.data as CreateFileOutputDto;

      setFileStatus((prev) => ({ ...prev, [file.name]: 'Uploaded' }));
      setUploadSuccess(true);

      setUploadedFiles((prevFileData) => {
        const updatedFileData = [...prevFileData, responseData];
        return updatedFileData;
      });
    } catch (error: any) {
      setFileStatus((prev) => ({
        ...prev,
        [file.name]: error.message,
      }));
    }
  };

  const fileUploadHandler = (file: File) => {
    const formData = new FormData();
    formData.append('uploads', file);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload', true);

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        const progress = Math.round((event.loaded / event.total) * 100);
        setFileProgress((prev) => ({ ...prev, [file.name]: progress }));
      }
    });

    xhr.addEventListener('readystatechange', () => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);

          setUploadedFiles((prev) => ({ ...prev, [file.name]: response }));
          setFileStatus((prev) => ({ ...prev, [file.name]: 'Uploaded' }));
          setUploadSuccess(true);
          // onFileUpload((prev: { [key: string]: CreateFileOutputDto }) => ({ ...prev, [file.name]: response }));
        } else {
          setFileStatus((prev) => ({
            ...prev,
            [file.name]:
              'Error while uploading the file. Server response: ' +
              xhr.statusText,
          }));
        }
      }
    });

    xhr.send(formData);
  };

  return (
    <div
      className={`flex w-full flex-col gap-4
      ${bordered && color === 'default' ? 'border border-muted-200 dark:border-muted-700' : ''}
      ${bordered && color === 'contrast' ? 'border border-muted-200 dark:border-muted-800' : ''}
      ${bordered && color === 'muted' ? 'border border-muted-200 dark:border-muted-700' : ''}
      ${bordered && color === 'mutedContrast' ? 'border border-muted-200 dark:border-muted-800' : ''}
      ${shape === 'rounded' ? 'rounded-md' : ''}
      ${shape === 'smooth' ? 'rounded-lg' : ''}
      ${shape === 'curved' ? 'rounded-xl' : ''}
      ${shape === 'full' ? 'rounded-xl' : ''}
      ${color === 'default' ? 'bg-white dark:bg-muted-800' : ''}
      ${color === 'contrast' ? 'bg-white dark:bg-muted-950' : ''}
      ${color === 'muted' ? 'bg-muted-100 dark:bg-muted-800' : ''}
      ${color === 'mutedContrast' ? 'bg-muted-100 dark:bg-muted-950' : ''}
    `}
    >
      {uploadSuccess ? (
        <div
          className={`flex flex-col gap-2 py-3
          ${spaced ? 'px-6' : ''}
        `}
        >
          {isError ? (
            <div className="mt-3 w-full text-center [&+div]:hidden">
              <IconBox
                icon="ph:plus-circle-duotone"
                variant="pastel"
                color="danger"
                className="mx-auto mb-2 rotate-45"
              />
              <h3 className="mb-1 text-base font-light text-muted-800 dark:text-muted-100">
                Upload error
              </h3>
              <p className="mx-auto max-w-[320px] text-sm text-muted-500 dark:text-muted-400">
                Sorry, there was a problem uploading your file(s).
              </p>
            </div>
          ) : (
            <></>
          )}
          <div className="mt-3 w-full text-center">
            <IconBox
              icon="ph:check-circle-duotone"
              variant="pastel"
              color="success"
              className="mx-auto mb-2"
            />
            <h3 className="mb-1 text-base font-light text-muted-800 dark:text-muted-100">
              Carregamento concluído
            </h3>
            <p className="mx-auto max-w-[320px] text-sm text-muted-500 dark:text-muted-400">
              Ótimo, seu{allowMultiple ? 's' : ''} arquivo
              {allowMultiple ? 's' : ''} fo{allowMultiple ? 'ram' : 'i'}{' '}
              carregado{allowMultiple ? 's' : ''} com sucesso.
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full">
          <label
            className={`block pb-3 pt-6
            ${spaced ? 'px-6' : ''}
          `}
          >
            <span className="block text-sm text-muted-500 dark:text-muted-400">
              {label}
            </span>
            <span className="block text-xs text-muted-500 dark:text-muted-400">
              {labelAlt}
            </span>
          </label>

          {!isError ? (
            <div
              className={`group
              ${spaced ? 'px-6' : ''}
            `}
            >
              <div
                className={`relative border-2 border-dashed border-muted-300 bg-muted-50 p-5 dark:border-muted-700 dark:bg-muted-800
                ${shape === 'rounded' ? 'rounded-md' : ''}
                ${shape === 'smooth' ? 'rounded-lg' : ''}
                ${shape === 'curved' ? 'rounded-xl' : ''}
                ${shape === 'full' ? 'rounded-xl' : ''}
            `}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  className="mx-auto mb-4 h-14 w-14 text-muted-400 transition-colors duration-300 group-hover:text-primary-500"
                >
                  <g fill="none" stroke="currentColor" strokeLinejoin="round">
                    <path d="M2 14.5A4.5 4.5 0 0 0 6.5 19h12a3.5 3.5 0 0 0 .5-6.965a7 7 0 0 0-13.76-1.857A4.502 4.502 0 0 0 2 14.5Z" />
                    <path
                      strokeLinecap="round"
                      d="m14 11l-2-2m0 0l-2 2m2-2v6"
                    />
                  </g>
                </svg>
                <div className="mx-auto flex max-w-xs flex-col text-center">
                  <label>
                    <input
                      id={id}
                      type="file"
                      className="hidden w-36 cursor-pointer text-sm"
                      onChange={fileSelectedHandler}
                      accept={
                        acceptedFileTypes
                          ? acceptedFileTypes.join(',')
                          : undefined
                      }
                      ref={fileInputRef}
                      multiple={allowMultiple} // Added the 'multiple' attribute conditionally
                    />
                    <label
                      htmlFor={id}
                      className={`mx-auto flex w-40 cursor-pointer items-center justify-center bg-primary-500 px-3 py-2 text-center text-sm font-normal text-white transition-colors duration-300 hover:bg-primary-400 active:bg-primary-500
                      ${shape === 'rounded' ? 'rounded-md' : ''}
                      ${shape === 'smooth' ? 'rounded-lg' : ''}
                      ${shape === 'curved' ? 'rounded-xl' : ''}
                      ${shape === 'full' ? 'rounded-full' : ''}
                    `}
                    >
                      Selecionar arquivo{allowMultiple ? 's' : ''}
                    </label>
                  </label>

                  <div className="mt-3 text-xs uppercase text-muted-500 dark:text-muted-400">
                    ou solte {allowMultiple ? 'os' : 'um'} arquivo
                    {allowMultiple ? 's' : ''} aqui
                  </div>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          <label className="block">
            <span className="text-sm font-medium text-danger-500">
              {uploadError}
            </span>
          </label>
        </div>
      )}

      <div
        className={`flex flex-col-reverse gap-2 overflow-x-auto
        ${spaced ? 'px-6' : ''}
      `}
      >
        {Object.entries(fileProgress).map(([fileName, progress]) => (
          <div key={fileName} className="flex flex-col gap-1 text-xs">
            <p className="text-muted-500 dark:text-muted-400">{fileName}</p>
            <div className="flex h-6 items-center gap-2 overflow-hidden rounded-full border border-muted-200 px-3  dark:border-muted-700">
              <Progress size="xs" value={progress} />
              {progress === 100 ? (
                <>
                  {fileStatus[fileName] === 'Uploaded' ? (
                    <Icon
                      icon="ph:check-circle-duotone"
                      className="-me-3 h-6 w-6 text-success-500"
                    />
                  ) : (
                    <Icon
                      icon="ph:plus-circle-duotone"
                      className="-me-3 h-6 w-6 rotate-45 text-danger-500"
                    />
                  )}
                </>
              ) : (
                ''
              )}
            </div>
            <p className="mb-2 text-xs font-normal text-danger-500">
              {fileStatus[fileName] !== 'Uploaded' ? fileStatus[fileName] : ''}
            </p>
          </div>
        ))}
      </div>
      <div>
        {uploadSuccess || isError ? (
          <div
            className={`pb-6
            ${spaced ? 'px-6' : ''}
          `}
          >
            <Button
              shape={shape}
              color="muted"
              type="button"
              className="w-full"
              onClick={resetUploader}
            >
              Carregar novamente
            </Button>
          </div>
        ) : (
          ''
        )}
      </div>
    </div>
  );
}
