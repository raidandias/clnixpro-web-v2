import React, { useState } from 'react';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import type { FindOneHealthInsuranceOutputDto } from '@/sdk/health-insurances';
import { formatDate } from '@/utils/date';
import { formatInputAsCurrency } from '@/utils/currency';
import { fileAPI } from '@/sdk/api';
import downloadDocument from '@/utils/downloadDocument';

type HealthInsuranceListProps = {
  datas: FindOneHealthInsuranceOutputDto[];
  onEdit: (id: string) => void;
};

const HealthInsuranceList: React.FC<HealthInsuranceListProps> = ({
  datas,
  onEdit,
}) => {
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

  const handleSetDocument = async (
    pathDocument: string,
    id: string,
    name?: string,
  ) => {
    setLoadingFileId(id);
    try {
      const fileBlob = await searchFile(pathDocument);
      return downloadDocument(fileBlob, name);
    } finally {
      setLoadingFileId(null);
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse">
        <thead>
          <tr className="border-b border-muted-200 text-left dark:border-muted-700">
            <th className="px-4 py-3 font-sans text-xs font-medium uppercase tracking-wide text-muted-400">
              Convênio
            </th>
            <th className="px-4 py-3 font-sans text-xs font-medium uppercase tracking-wide text-muted-400">
              Renovação
            </th>
            <th className="px-4 py-3 font-sans text-xs font-medium uppercase tracking-wide text-muted-400">
              Valor
            </th>
            <th className="px-4 py-3 font-sans text-xs font-medium uppercase tracking-wide text-muted-400">
              Atualização
            </th>
            <th className="px-4 py-3 text-right font-sans text-xs font-medium uppercase tracking-wide text-muted-400">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-muted-200 dark:divide-muted-700">
          {datas?.map((data) => (
            <tr
              key={data.id}
              className="transition-colors duration-200 hover:bg-muted-50 dark:hover:bg-muted-900/40"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800">
                    <Avatar
                      size="xxs"
                      shape="straight"
                      mask="blob"
                      src={data.pathLogo}
                      alt={data.name}
                    />
                  </div>
                  <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {data.name}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                  {formatDate(data.dateOfBirthday, 'dd/mm/yyyy')}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className="whitespace-nowrap font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                  {formatInputAsCurrency(data.costPrice.toString(), 'BRL')}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                  {formatDate(data.updatedAt, 'dd/mm/yyyy')}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    size="sm"
                    color="muted"
                    shape="smooth"
                    onClick={() => onEdit(data.id)}
                  >
                    <Icon icon="lucide:pencil" className="h-3.5 w-3.5" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    color="default"
                    shape="smooth"
                    loading={loadingFileId === data.id}
                    onClick={() =>
                      handleSetDocument(data.pathDocument, data.id, data.name)
                    }
                  >
                    <Icon icon="lucide:download" className="h-3.5 w-3.5" />
                    Contrato
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HealthInsuranceList;
