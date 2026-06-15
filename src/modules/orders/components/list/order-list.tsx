import React, { useState } from 'react';

import Card from '@/components/elements/base/card/Card';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Button from '@/components/elements/base/button/Button';
import Modal from '@/components/elements/base/modal/Modal';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';
import { formatDate } from '@/utils/date';

interface OrderListProps {
  orders: any[];
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
  onEdit?: (id: string) => void;
  onCreate?: () => void;
  onDelete?: (id: string) => Promise<void> | void;
}

const STATUS_LABEL: Record<string, string> = {
  WAITING: 'Aguardando',
  CONFIRMED: 'Confirmado',
  CANCELED: 'Cancelado',
};

const STATUS_BADGE: Record<string, string> = {
  WAITING:
    'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
  CONFIRMED:
    'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
  CANCELED:
    'bg-danger-100 text-danger-700 dark:bg-danger-500/20 dark:text-danger-400',
};

export default function OrderList({
  orders,
  loading,
  error,
  onRetry,
  onEdit,
  onCreate,
  onDelete,
}: OrderListProps) {
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'createdAt',
      rule: 'desc',
    },
  );

  const [confirmId, setConfirmId] = useState<string | undefined>(undefined);
  const [deleting, setDeleting] = useState(false);

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const handleConfirmDelete = async () => {
    if (!confirmId) return;
    setDeleting(true);
    try {
      await onDelete?.(confirmId);
      setConfirmId(undefined);
    } finally {
      setDeleting(false);
    }
  };

  const hasData = orders.length > 0;
  const showError = !loading && error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  if (loading) {
    return <TableSkeleton rows={6} cols={5} />;
  }

  if (showError) {
    return (
      <ErrorState
        title="Erro ao carregar pedidos"
        description="Não foi possível obter a lista de pedidos. Tente novamente."
        onRetry={onRetry}
      />
    );
  }

  if (showEmpty) {
    return (
      <EmptyState
        icon="ph:shopping-cart-duotone"
        title="Nenhum pedido cadastrado"
        description="Comece criando o primeiro pedido da sua clínica."
        actionLabel="Novo Pedido"
        onAction={onCreate}
      />
    );
  }

  if (!showTable) {
    return null;
  }

  return (
    <>
      <Card color="contrast" shape="curved" className="overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse font-sans">
            <thead className="border-b border-muted-200 bg-muted-50 dark:border-muted-800 dark:bg-muted-900/40">
              <tr>
                <th className="w-[28%] px-4 py-3 text-start">
                  <HeadCell
                    label="Paciente"
                    sortField="patientId"
                    sorted={sorted}
                    onSort={handleSort}
                  />
                </th>
                <th className="w-[18%] px-4 py-3 text-start">
                  <HeadCell
                    label="Status"
                    sortField="status"
                    sorted={sorted}
                    onSort={handleSort}
                  />
                </th>
                <th className="w-[28%] px-4 py-3 text-start">
                  <HeadCell
                    label="Convênio"
                    sortField="healthInsuranceId"
                    sorted={sorted}
                    onSort={handleSort}
                  />
                </th>
                <th className="w-[16%] px-4 py-3 text-start">
                  <HeadCell
                    label="Criado em"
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
              {orders.map((order: any) => (
                <tr
                  key={order.id}
                  className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
                >
                  <td className="px-4 py-3">
                    <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                      {order.patient?.user?.name ?? order.patientId ?? '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        STATUS_BADGE[order.status] ??
                        'bg-muted-100 text-muted-600 dark:bg-muted-800 dark:text-muted-300'
                      }`}
                    >
                      {STATUS_LABEL[order.status] ?? order.status ?? '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                      {order.healthInsurance?.name ??
                        order.healthInsuranceId ??
                        '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                      {order.createdAt
                        ? formatDate(order.createdAt, 'dd/mm/yyyy')
                        : '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <DropdownAction>
                      <button
                        type="button"
                        onClick={() => onEdit?.(order.id)}
                        className="w-full text-start"
                      >
                        <ActionItem
                          icon="lucide:pencil"
                          text="Editar"
                          subtext="Editar o pedido"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(order.id)}
                        className="w-full text-start"
                      >
                        <ActionItem
                          icon="lucide:trash-2"
                          text="Excluir"
                          subtext="Remover o pedido"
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

      {/* Modal de confirmação de exclusão */}
      <Modal
        open={!!confirmId}
        size="sm"
        onBackdropClick={() => !deleting && setConfirmId(undefined)}
      >
        <Card color="contrast" className="p-6">
          <h3 className="font-sans text-base font-medium text-muted-800 dark:text-muted-100">
            Excluir pedido
          </h3>
          <p className="mt-2 text-sm text-muted-400">
            Tem certeza que deseja excluir este pedido? Esta ação não pode ser
            desfeita.
          </p>
          <div className="mt-6 flex items-center justify-end gap-x-2">
            <Button
              type="button"
              color="muted"
              className="h-10"
              disabled={deleting}
              onClick={() => setConfirmId(undefined)}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              color="danger"
              className="h-10"
              loading={deleting}
              disabled={deleting}
              onClick={handleConfirmDelete}
            >
              Excluir
            </Button>
          </div>
        </Card>
      </Modal>
    </>
  );
}
