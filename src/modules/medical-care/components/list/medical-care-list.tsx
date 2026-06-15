import React, { useState } from 'react';

import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';
import { formatDate } from '@/utils/date';

interface MedicalCareListProps {
  medicalCares: any[];
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onCreate?: () => void;
}

const STATUS_LABEL: Record<string, string> = {
  WAITING: 'Aguardando',
  CONFIRMED: 'Confirmado',
  CANCELED: 'Cancelado',
  IN_PROGRESS: 'Em andamento',
};

const STATUS_COLOR: Record<
  string,
  'muted' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
> = {
  WAITING: 'warning',
  CONFIRMED: 'success',
  CANCELED: 'danger',
  IN_PROGRESS: 'info',
};

export default function MedicalCareList({
  medicalCares,
  loading,
  error,
  onRetry,
  onEdit,
  onDelete,
  onCreate,
}: MedicalCareListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'startAt',
      rule: 'asc',
    },
  );

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const hasData = medicalCares.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={5} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar atendimentos"
        description="Não foi possível obter a lista de atendimentos. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="ph:first-aid-kit-duotone"
        title="Nenhum atendimento cadastrado"
        description="Comece registrando o primeiro atendimento da sua clínica."
        actionLabel="Novo Atendimento"
        onAction={onCreate}
      />
    );
  }

  if (!showTable) {
    return null;
  }

  return (
    <Card color="contrast" shape="curved" className="overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse font-sans">
          <thead className="border-b border-muted-200 bg-muted-50 dark:border-muted-800 dark:bg-muted-900/40">
            <tr>
              <th className="w-[34%] px-4 py-3 text-start">
                <HeadCell
                  label="Descrição"
                  sortField="description"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[15%] px-4 py-3 text-start">
                <HeadCell
                  label="Status"
                  sortField="status"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[18%] px-4 py-3 text-start">
                <HeadCell
                  label="Início"
                  sortField="startAt"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[18%] px-4 py-3 text-start">
                <HeadCell
                  label="Término"
                  sortField="endAt"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[15%] px-4 py-3 text-end">
                <HeadCell label="Ações" sortField="" sorted={sorted} />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
            {medicalCares.map((item: any) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
              >
                <td className="px-4 py-3">
                  <span className="line-clamp-2 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {item.description ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Tag
                    variant="pastel"
                    color={STATUS_COLOR[item.status] ?? 'muted'}
                    shape="rounded"
                  >
                    {STATUS_LABEL[item.status] ?? item.status ?? '-'}
                  </Tag>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {item.startAt
                      ? formatDate(item.startAt, 'dd/mm/yyyy')
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {item.endAt ? formatDate(item.endAt, 'dd/mm/yyyy') : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-end">
                  <DropdownAction>
                    <button
                      type="button"
                      onClick={() => onEdit?.(item.id)}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:pencil"
                        text="Editar"
                        subtext="Editar o atendimento"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete?.(item.id)}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:trash-2"
                        text="Excluir"
                        subtext="Remover o atendimento"
                      />
                    </button>
                  </DropdownAction>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
