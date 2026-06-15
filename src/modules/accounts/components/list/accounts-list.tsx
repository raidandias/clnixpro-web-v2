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

interface AccountsListProps {
  accounts: any[];
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
  onEdit?: (id: string) => void;
  onCreate?: () => void;
}

const STATUS_LABEL: Record<string, string> = {
  ENABLED: 'Ativa',
  DISABLED: 'Inativa',
  WAITING_APPROVAL: 'Aguardando',
};

const STATUS_CLASS: Record<string, string> = {
  ENABLED:
    'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
  DISABLED:
    'bg-muted-100 text-muted-600 dark:bg-muted-700/40 dark:text-muted-300',
  WAITING_APPROVAL:
    'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
};

export default function AccountsList({
  accounts,
  loading,
  error,
  onRetry,
  onEdit,
  onCreate,
}: AccountsListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'name',
      rule: 'asc',
    },
  );

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const hasData = accounts.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={5} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar contas"
        description="Não foi possível obter a lista de contas. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="ph:buildings-duotone"
        title="Nenhuma conta cadastrada"
        description="Comece cadastrando a primeira conta."
        actionLabel="Nova Conta"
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
              <th className="w-[26%] px-4 py-3 text-start">
                <HeadCell
                  label="Nome"
                  sortField="name"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[24%] px-4 py-3 text-start">
                <HeadCell
                  label="Documento"
                  sortField="document"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[24%] px-4 py-3 text-start">
                <HeadCell
                  label="E-mail"
                  sortField="email"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[12%] px-4 py-3 text-start">
                <HeadCell
                  label="Status"
                  sortField="status"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[10%] px-4 py-3 text-start">
                <HeadCell
                  label="Cadastro"
                  sortField="createdAt"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[4%] px-4 py-3 text-end">
                <HeadCell label="Ações" sortField="" sorted={sorted} />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
            {accounts.map((account: any) => (
              <tr
                key={account.id}
                className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
              >
                <td className="px-4 py-3">
                  <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {account.name ?? account.fantasyName ?? '-'}
                  </span>
                  {account.fantasyName && account.fantasyName !== account.name ? (
                    <span className="block font-sans text-xs text-muted-400">
                      {account.fantasyName}
                    </span>
                  ) : null}
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {account.document
                      ? `${account.documentType ?? ''} ${account.document}`.trim()
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {account.email ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-sans text-xs font-medium ${
                      STATUS_CLASS[account.status] ?? STATUS_CLASS.DISABLED
                    }`}
                  >
                    {STATUS_LABEL[account.status] ?? account.status ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {account.createdAt
                      ? formatDate(account.createdAt, 'dd/mm/yyyy')
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-end">
                  <DropdownAction>
                    <button
                      type="button"
                      onClick={() => onEdit?.(account.id)}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:pencil"
                        text="Editar"
                        subtext="Editar a conta"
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
