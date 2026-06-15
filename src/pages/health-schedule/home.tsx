import React, { useEffect, useMemo, useState } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Modal from '@/components/elements/base/modal/Modal';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import { CalendarBig } from '@/components/elements/base/calendar-big/CalendarBig';
import type { CalendarEvent } from '@/components/elements/base/calendar-big/types';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';
import ScheduleForm from '@/modules/schedule/components/form/schedule-form';
import { useSchedule } from '@/modules/schedule/use-schedule.hook';
import { ScheduleStatus } from '@/sdk/schedule';
import { notifyError, notifySuccess } from '@/utils/notify';

const statusLabels: Record<string, string> = {
  [ScheduleStatus.Waiting]: 'Aguardando',
  [ScheduleStatus.Confirmed]: 'Confirmado',
  [ScheduleStatus.Canceled]: 'Cancelado',
  [ScheduleStatus.Completed]: 'Concluído',
};

const statusBadgeClasses: Record<string, string> = {
  [ScheduleStatus.Waiting]:
    'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-300',
  [ScheduleStatus.Confirmed]:
    'bg-info-100 text-info-700 dark:bg-info-500/20 dark:text-info-300',
  [ScheduleStatus.Canceled]:
    'bg-danger-100 text-danger-700 dark:bg-danger-500/20 dark:text-danger-300',
  [ScheduleStatus.Completed]:
    'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-300',
};

const dateTimeFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function formatDateTime(value?: string): string {
  if (!value) return '-';
  const date = new Date(value);
  if (isNaN(date.getTime())) return '-';
  return dateTimeFormatter.format(date);
}

const HealthScheduleHome = () => {
  const { schedules, loading, error, findAll, remove } = useSchedule();

  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: 'startAt',
      rule: 'asc',
    },
  );

  // Modal de criação/edição: `undefined` = fechado, `null` = criação,
  // `string` = edição do registro com aquele id.
  const [formTargetId, setFormTargetId] = useState<string | null | undefined>(
    undefined,
  );
  const isFormOpen = formTargetId !== undefined;

  // Modal de confirmação de exclusão.
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string;
    label: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadSchedules();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadSchedules = async () => {
    try {
      await findAll({ perPage: '100' });
    } catch {
      // erro tratado via estado `error` do hook
    }
  };

  const openCreate = () => setFormTargetId(null);
  const openEdit = (id: string) => setFormTargetId(id);
  const closeForm = () => setFormTargetId(undefined);

  const handleFormSuccess = async () => {
    closeForm();
    await loadSchedules();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await remove(deleteTarget.id);
      notifySuccess('Agendamento excluído com sucesso!');
      setDeleteTarget(null);
      await loadSchedules();
    } catch (err: any) {
      notifyError(err?.error?.message || 'Erro ao excluir agendamento');
    } finally {
      setDeleting(false);
    }
  };

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const list = useMemo(() => schedules?.data ?? [], [schedules]);
  const hasData = list.length > 0;
  const showError = !loading && !!error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  // Eventos reais para o calendário (mantém o calendário funcional).
  const events: CalendarEvent[] = useMemo(
    () =>
      list
        .map((item: any) => {
          const start = new Date(item.startAt);
          const end = new Date(item.endAt);
          if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;
          const professionalName = item.hostProfessional?.user?.name;
          const patientName = item.patient?.user?.name;
          return {
            id: item.id,
            title:
              patientName && professionalName
                ? `${patientName} • ${professionalName}`
                : patientName || professionalName || 'Agendamento',
            start,
            end,
            type: 'appointment',
            participants: [
              patientName && {
                id: item.patientId,
                name: patientName,
                role: 'Paciente',
                email: item.patient?.user?.email,
              },
              professionalName && {
                id: item.hostProfessionalId,
                name: professionalName,
                role: item.hostProfessional?.ocupation || 'Profissional',
                email: item.hostProfessional?.user?.email,
              },
            ].filter(Boolean),
          } as CalendarEvent;
        })
        .filter(Boolean) as CalendarEvent[],
    [list],
  );

  return (
    <Layout title="Agenda" color="muted">
      <main id="schedule-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Gerenciar Agendamentos
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Visualize a agenda e gerencie os agendamentos da sua clínica.
            </p>
          </div>
          <div className="flex w-full items-center justify-end md:w-auto">
            <Button
              type="button"
              color="primary"
              shape="smooth"
              onClick={openCreate}
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo agendamento</span>
            </Button>
          </div>
        </div>

        {/* Calendário (sempre visível e funcional) */}
        <div className="mb-8">
          <CalendarBig
            events={events}
            onSelectEvent={(event) => openEdit(event.id)}
            onSelectSlot={() => openCreate()}
          />
        </div>

        {/* Loading */}
        {loading && <TableSkeleton rows={6} cols={5} />}

        {/* Error */}
        {showError && (
          <ErrorState
            title="Erro ao carregar agendamentos"
            description="Não foi possível obter a lista de agendamentos. Tente novamente."
            onRetry={loadSchedules}
          />
        )}

        {/* Empty */}
        {showEmpty && (
          <EmptyState
            icon="lucide:calendar-plus"
            title="Nenhum agendamento cadastrado"
            description="Comece criando o primeiro agendamento da sua clínica."
            actionLabel="Novo agendamento"
            onAction={openCreate}
          />
        )}

        {/* Data */}
        {showTable && (
          <Card color="contrast" shape="curved" className="overflow-hidden">
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse font-sans">
                <thead className="border-b border-muted-200 bg-muted-50 dark:border-muted-800 dark:bg-muted-900/40">
                  <tr>
                    <th className="w-[24%] px-4 py-3 text-start">
                      <HeadCell
                        label="Paciente"
                        sortField="patient"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[24%] px-4 py-3 text-start">
                      <HeadCell
                        label="Profissional"
                        sortField="professional"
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
                    <th className="w-[10%] px-4 py-3 text-start">
                      <HeadCell
                        label="Status"
                        sortField="status"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[6%] px-4 py-3 text-end">
                      <HeadCell label="Ações" sortField="" sorted={sorted} />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
                  {list.map((schedule: any) => (
                    <tr
                      key={schedule.id}
                      className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
                    >
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                          {schedule.patient?.user?.name ?? '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {schedule.hostProfessional?.user?.name ?? '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {formatDateTime(schedule.startAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {formatDateTime(schedule.endAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-1 font-sans text-xs font-medium ${
                            statusBadgeClasses[schedule.status] ??
                            'bg-muted-100 text-muted-600 dark:bg-muted-900 dark:text-muted-300'
                          }`}
                        >
                          {statusLabels[schedule.status] ?? schedule.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <IconButton
                            type="button"
                            size="sm"
                            shape="full"
                            title="Editar"
                            aria-label="Editar agendamento"
                            onClick={() => openEdit(schedule.id)}
                          >
                            <Icon icon="lucide:edit" className="h-4 w-4" />
                          </IconButton>
                          <IconButton
                            type="button"
                            size="sm"
                            shape="full"
                            color="danger"
                            title="Excluir"
                            aria-label="Excluir agendamento"
                            onClick={() =>
                              setDeleteTarget({
                                id: schedule.id,
                                label: schedule.patient?.user?.name
                                  ? `o agendamento de ${schedule.patient.user.name}`
                                  : 'este agendamento',
                              })
                            }
                          >
                            <Icon icon="lucide:trash-2" className="h-4 w-4" />
                          </IconButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Modal de criação/edição com o formulário do módulo */}
        <Modal open={isFormOpen} size="3xl" onBackdropClick={closeForm}>
          {isFormOpen && (
            <ScheduleForm
              id={formTargetId ?? undefined}
              onSuccess={handleFormSuccess}
              onClose={closeForm}
            />
          )}
        </Modal>

        {/* Modal de confirmação de exclusão */}
        <Modal
          open={!!deleteTarget}
          size="sm"
          onBackdropClick={() => !deleting && setDeleteTarget(null)}
        >
          <Card shape="curved" className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-danger-100 text-danger-500 dark:bg-danger-500/20 dark:text-danger-400">
                <Icon icon="lucide:alert-triangle" className="h-7 w-7" />
              </div>
              <h3 className="font-sans text-lg font-medium text-muted-800 dark:text-muted-100">
                Excluir agendamento
              </h3>
              <p className="mt-1 font-sans text-sm text-muted-500 dark:text-muted-400">
                Tem certeza que deseja excluir{' '}
                <span className="font-medium text-muted-700 dark:text-muted-200">
                  {deleteTarget?.label}
                </span>
                ? Esta ação não poderá ser desfeita.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2">
              <Button
                type="button"
                color="muted"
                shape="smooth"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancelar
              </Button>
              <Button
                type="button"
                color="danger"
                shape="smooth"
                loading={deleting}
                disabled={deleting}
                onClick={handleConfirmDelete}
              >
                Excluir
              </Button>
            </div>
          </Card>
        </Modal>
      </main>
    </Layout>
  );
};

export default HealthScheduleHome;
