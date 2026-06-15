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
import type { FindOneSupplierOutputDto } from '@/sdk/financial/api';

interface SupplierListProps {
  suppliers: FindOneSupplierOutputDto[];
  loading: boolean;
  error: boolean;
  deletingId?: string | null;
  onRetry?: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onCreate?: () => void;
}

export default function SupplierList({
  suppliers,
  loading,
  error,
  deletingId,
  onRetry,
  onEdit,
  onDelete,
  onCreate,
}: SupplierListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'name',
      rule: 'asc',
    },
  );

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const hasData = suppliers.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={4} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar fornecedores"
        description="Não foi possível obter a lista de fornecedores. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="lucide:building-2"
        title="Nenhum fornecedor cadastrado"
        description="Comece cadastrando o primeiro fornecedor da sua clínica."
        actionLabel="Novo Fornecedor"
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
              <th className="w-[30%] px-4 py-3 text-start">
                <HeadCell
                  label="Nome"
                  sortField="name"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[30%] px-4 py-3 text-start">
                <HeadCell
                  label="E-mail"
                  sortField="email"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[18%] px-4 py-3 text-start">
                <HeadCell
                  label="Telefone"
                  sortField="phone"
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
            {suppliers.map((supplier) => (
              <tr
                key={supplier.id}
                className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
              >
                <td className="px-4 py-3">
                  <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {supplier.name ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {supplier.email ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {supplier.phone ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {supplier.createdAt
                      ? formatDate(supplier.createdAt, 'dd/mm/yyyy')
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-end">
                  <DropdownAction>
                    <button
                      type="button"
                      onClick={() => onEdit?.(supplier.id)}
                      className="w-full text-start"
                      disabled={deletingId === supplier.id}
                    >
                      <ActionItem
                        icon="lucide:pencil"
                        text="Editar"
                        subtext="Editar fornecedor"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete?.(supplier.id)}
                      className="w-full text-start"
                      disabled={deletingId === supplier.id}
                    >
                      <ActionItem
                        icon="lucide:trash-2"
                        text="Excluir"
                        subtext="Remover fornecedor"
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
