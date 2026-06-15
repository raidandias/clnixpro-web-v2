import React, { useState } from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import type { FindOneHealthInsuranceOutputDto } from '@/sdk/health-insurances';
import { formatDate } from '@/utils/date';
import { formatInputAsCurrency } from '@/utils/currency';
import { fileAPI } from '@/sdk/api';
import downloadDocument from '@/utils/downloadDocument';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

type HealthInsuranceListProps = {
  datas: FindOneHealthInsuranceOutputDto[];
};

const HealthInsuranceList: React.FC<HealthInsuranceListProps> = ({ datas }) => {
  const [loadingFileId, setLoadingFileId] = useState<string | null>(null);

  const searchFile = async (path: string) => {
    try {
      const file = await fileAPI.fileControllerFindOne(path, {
        responseType: 'blob',
      });

      return file.data as Blob;
    } catch (error) {
      console.error('Erro ao buscar arquivo:', error);
      throw error;
    }
  };

  const handleSetDocument = async (pathDocument: string, id: string, name?: string) => {
    setLoadingFileId(id);
    const fileBlob = await searchFile(pathDocument);
    setLoadingFileId(null)
    return downloadDocument(fileBlob, name)
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
      {datas?.map((data, index) => (
        <Card
          key={index}
          shape="smooth"
          color="contrast"
          className="flex flex-col items-center p-6 lg:flex-row"
        >
          <div className="flex w-full flex-col items-center justify-center gap-4 lg:w-auto lg:flex-row lg:justify-start">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800">
              <Avatar
                size="md"
                shape="straight"
                mask="blob"
                src={data.pathLogo}
                alt={data.name}
              />
            </div>
            <div className="text-center lg:text-start">
              <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                {data.name}
              </h4>
              <p className="font-sans text-xs text-muted-400">
                Aniversário {formatDate(data.dateOfBirthday, 'dd/mm/yyyy')} | Atualização {formatDate(data.updatedAt, 'dd/mm/yyyy')}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:ms-auto lg:flex-row">
            <div className="my-4 text-center lg:my-0 lg:me-8 lg:text-start">
              <span className="block text-xs uppercase leading-snug text-muted-400">
                Valor da renovação
              </span>
              <span className="block whitespace-nowrap text-lg font-medium leading-snug text-muted-800 dark:text-muted-100">
                {formatInputAsCurrency(data.costPrice.toString(), 'BRL')}
              </span>
            </div>
            <ButtonLink href={`health-insurance/save?id=${data.id}`} className="!rounded-bs-none !min-w-[80px] !rounded-e-none">
              Editar
            </ButtonLink>
            <div className="flex items-center">
              <Button
                className="!min-w-[80px] !rounded-s-none"
                loading={loadingFileId === data.id}
                onClick={() => handleSetDocument(data.pathDocument, data.id, data.name)}>Baixar contrato</Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default HealthInsuranceList;