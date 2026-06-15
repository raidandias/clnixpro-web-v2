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

interface PatientListProps {
  patients: any[];
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
  onView?: (id: string) => void;
  onCreate?: () => void;
}

export default function PatientList({
  patients,
  loading,
  error,
  onRetry,
  onView,
  onCreate,
}: PatientListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'name',
      rule: 'asc',
    },
  );

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const hasData = patients.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={4} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar pacientes"
        description="Não foi possível obter a lista de pacientes. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="lucide:user-plus"
        title="Nenhum paciente cadastrado"
        description="Comece vinculando o primeiro paciente da sua clínica."
        actionLabel="Novo Paciente"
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
              <th className="w-[30%] px-4 py-3 text-start">
                <HeadCell
                  label="Email"
                  sortField="email"
                  sorted={sorted}
                  onSort={handleSort}
                />
              </th>
              <th className="w-[20%] px-4 py-3 text-start">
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
            {patients.map((patient: any) => (
              <tr
                key={patient.id}
                className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
              >
                <td className="px-4 py-3">
                  <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                    {patient.user?.name ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {patient.user?.email ?? '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {patient.user?.phoneNumber
                      ? `+${patient.user.countryCodePhone} (${patient.user.areaCodePhone}) ${patient.user.phoneNumber}`
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    {patient.createdAt
                      ? formatDate(patient.createdAt, 'dd/mm/yyyy')
                      : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-end">
                  <DropdownAction>
                    <button
                      type="button"
                      onClick={() => onView?.(patient.id)}
                      className="w-full text-start"
                    >
                      <ActionItem
                        icon="lucide:eye"
                        text="Visualizar"
                        subtext="Ver o paciente"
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
