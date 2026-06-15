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

import type { UserRow } from '../../use-users.hook';

interface UserListProps {
  users: UserRow[];
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
  onEdit?: (id: string) => void;
  onCreate?: () => void;
}

const STATUS_LABEL: Record<string, string> = {
  ENABLE: 'Ativo',
  DISABLE: 'Inativo',
  WAITING_CONFIRMATION: 'Aguardando confirmacao',
};

export default function UserList({
  users,
  loading,
  error,
  onRetry,
  onEdit,
  onCreate,
}: UserListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'name',
      rule: 'asc',
    },
  );

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const hasData = users.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={5} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar usuarios"
        description="Nao foi possivel obter a lista de usuarios. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="ph:users-duotone"
        title="Nenhum usuario cadastrado"
        description="Comece cadastrando o primeiro usuario da sua clinica."
        actionLabel="Novo Usuario"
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
              <th className="w-[28%] px-4 py-3 text-start">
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
                  sortField="phoneNumber"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[14%] px-4 py-3 text-start">
                <HeadCell
                  label="Status"
                  sortField="userStatus"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[14%] px-4 py-3 text-end">
                <HeadCell label="Acoes" sortField="" sorted={sorted} />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
            {users.map((user) => (
              <tr
                key={user.id}
                className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
              >
                <td className="px-4 py-3">
                  <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {user.name ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {user.email ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {user.phoneNumber
                      ? `+${user.countryCodePhone ?? ''} (${
                          user.areaCodePhone ?? ''
                        }) ${user.phoneNumber}`
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {user.userStatus
                      ? STATUS_LABEL[user.userStatus] ?? user.userStatus
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-end">
                  <DropdownAction>
                    <button
                      type="button"
                      onClick={() => onEdit?.(user.id)}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:pencil"
                        text="Editar"
                        subtext="Editar o usuario"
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
