import React, { useState } from 'react';

import Card from '@/components/elements/base/card/Card';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';
import { formatDate } from '@/utils/date';

interface BenefitListProps {
  benefits: any[];
  loading: boolean;
  error: boolean;
  deletingId?: string | null;
  onRetry?: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onCreate?: () => void;
}

function formatCurrency(value?: number): string {
  if (value === null || value === undefined) return '-';
  try {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  } catch {
    return String(value);
  }
}

export default function BenefitList({
  benefits,
  loading,
  error,
  deletingId,
  onRetry,
  onEdit,
  onDelete,
  onCreate,
}: BenefitListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'name',
      rule: 'asc',
    },
  );

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const handleDelete = (id: string) => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm('Tem certeza que deseja excluir este benefício?')
    ) {
      return;
    }
    onDelete?.(id);
  };

  const hasData = benefits.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={4} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar benefícios"
        description="Não foi possível obter a lista de benefícios. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="ph:gift-duotone"
        title="Nenhum benefício cadastrado"
        description="Comece cadastrando o primeiro benefício da sua clínica."
        actionLabel="Novo Benefício"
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
              <th className="w-[28%] px-4 py-3 text-start">
                <HeadCell
                  label="Nome"
                  sortField="name"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[34%] px-4 py-3 text-start">
                <HeadCell
                  label="Descrição"
                  sortField="description"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[16%] px-4 py-3 text-start">
                <HeadCell
                  label="Valor"
                  sortField="valuePrice"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[12%] px-4 py-3 text-start">
                <HeadCell
                  label="Cadastro"
                  sortField="createdAt"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[10%] px-4 py-3 text-end">
                <HeadCell label="Ações" sortField="" sorted={sorted} />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
            {benefits.map((benefit: any) => (
              <tr
                key={benefit.id}
                className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
              >
                <td className="px-4 py-3">
                  <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {benefit.name ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {benefit.description ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {formatCurrency(benefit.valuePrice)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {benefit.createdAt
                      ? formatDate(benefit.createdAt, 'dd/mm/yyyy')
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-end">
                  <DropdownAction>
                    <button
                      type="button"
                      onClick={() => onEdit?.(benefit.id)}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:pencil"
                        text="Editar"
                        subtext="Editar o benefício"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(benefit.id)}
                      disabled={deletingId === benefit.id}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:trash-2"
                        text="Excluir"
                        subtext="Remover o benefício"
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
