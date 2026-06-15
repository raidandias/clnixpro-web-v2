import type {
  CreateScheduleInputBodyDto,
  UpdateScheduleInputBodyDto,
} from '@/sdk/schedule';
import { ScheduleStatus } from '@/sdk/schedule';

import { useEffect, useMemo, useState } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import { FormSkeleton } from '@/components/elements/base/skeleton';

import { notifyError, notifySuccess } from '@/utils/notify';

import { scheduleSchema } from '../../schedule.schema';
import { useSchedule } from '../../use-schedule.hook';
import { useProfessional } from '@/modules/professional/use-professional.hook';
import { usePatient } from '@/modules/health-patient/use-patient.hook';
import ProfessionalItemService from '@/modules/professional-item/professional-item.service';

interface ScheduleFormProps {
  /** Quando informado, o formulário entra em modo de edição. */
  id?: string;
  /** Chamado após salvar com sucesso (criação ou edição). */
  onSuccess?: () => void;
  /** Chamado ao cancelar/fechar o formulário (sem navegação). */
  onClose?: () => void;
  /** Recebe o registro carregado em modo de edição. */
  onDataReceived?: (data: any) => void;
}

const PROCEDURE_SEPARATOR = '::';

const statusOptions = [
  { label: 'Aguardando', value: ScheduleStatus.Waiting },
  { label: 'Confirmado', value: ScheduleStatus.Confirmed },
  { label: 'Cancelado', value: ScheduleStatus.Canceled },
  { label: 'Concluído', value: ScheduleStatus.Completed },
];

/** Converte uma string ISO para o formato aceito por `<input type="datetime-local">`. */
function toDatetimeLocal(value?: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Converte o valor de um `datetime-local` para ISO. */
function toIso(value?: string): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (isNaN(date.getTime())) return undefined;
  return date.toISOString();
}

export default function ScheduleForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: ScheduleFormProps) {
  const { create, update, findById } = useSchedule();
  const { professionals, findAll: findProfessionals } = useProfessional();
  const { patients, findAll: findPatients } = usePatient();

  const isEdit = !!id;
  const [loadingRecord, setLoadingRecord] = useState(isEdit);
  const [loadingProcedures, setLoadingProcedures] = useState(false);
  const [procedures, setProcedures] = useState<any[]>([]);
  const [readOnlyInfo, setReadOnlyInfo] = useState<{
    professional?: string;
    patient?: string;
  }>({});

  const methods = useForm({
    resolver: yupResolver(scheduleSchema),
    context: { isEdit },
    mode: 'onChange',
    defaultValues: {
      hostProfessionalId: '',
      patientId: '',
      procedure: '',
      startAt: '',
      endAt: '',
      status: ScheduleStatus.Waiting as string,
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = methods;

  const selectedProfessionalId = watch('hostProfessionalId');

  // Carrega listas auxiliares apenas no modo de criação.
  useEffect(() => {
    if (isEdit) return;
    findProfessionals({ perPage: '100' }).catch(() => undefined);
    findPatients({ perPage: '100' }).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit]);

  // Ao escolher um profissional, carrega os procedimentos vinculados a ele.
  useEffect(() => {
    if (isEdit || !selectedProfessionalId) {
      setProcedures([]);
      return;
    }

    let active = true;
    setLoadingProcedures(true);
    setValue('procedure', '');

    ProfessionalItemService.findAll({
      page: '1',
      perPage: '100',
      professionalId: selectedProfessionalId,
    })
      .then((result) => {
        if (!active) return;
        setProcedures(result?.data ?? []);
      })
      .catch(() => {
        if (active) setProcedures([]);
      })
      .finally(() => {
        if (active) setLoadingProcedures(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProfessionalId, isEdit]);

  // Carrega o registro em modo de edição.
  useEffect(() => {
    let active = true;

    async function loadSchedule() {
      if (!id) {
        setLoadingRecord(false);
        return;
      }

      setLoadingRecord(true);
      try {
        const record = await findById(id);
        if (!active) return;
        if (record) {
          reset({
            hostProfessionalId: record.hostProfessionalId ?? '',
            patientId: record.patientId ?? '',
            procedure:
              record.itemId && record.itemCatalogId
                ? `${record.itemId}${PROCEDURE_SEPARATOR}${record.itemCatalogId}`
                : '',
            startAt: toDatetimeLocal(record.startAt),
            endAt: toDatetimeLocal(record.endAt),
            status: record.status ?? ScheduleStatus.Waiting,
          });
          setReadOnlyInfo({
            professional: record.hostProfessional?.user?.name,
            patient: record.patient?.user?.name,
          });
          onDataReceived?.(record);
        }
      } catch (error) {
        notifyError('Erro ao carregar agendamento');
      } finally {
        if (active) setLoadingRecord(false);
      }
    }

    loadSchedule();

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const professionalOptions = useMemo(
    () => [
      { label: 'Selecione um profissional', value: '' },
      ...((professionals?.data ?? []).map((item: any) => ({
        label: item.user?.name
          ? `${item.user.name}${item.ocupation ? ` — ${item.ocupation}` : ''}`
          : item.id,
        value: item.id,
      })) as { label: string; value: string }[]),
    ],
    [professionals],
  );

  const patientOptions = useMemo(
    () => [
      { label: 'Selecione um paciente', value: '' },
      ...((patients?.data ?? []).map((item: any) => ({
        label: item.user?.name ?? item.id,
        value: item.id,
      })) as { label: string; value: string }[]),
    ],
    [patients],
  );

  const procedureOptions = useMemo(
    () => [
      { label: 'Selecione um procedimento', value: '' },
      ...procedures.map((item: any) => {
        const catalog = item.itemCatalogs?.[0];
        const name =
          catalog?.title || catalog?.name || item.itemCatalogId || item.id;
        return {
          label: name,
          value: `${item.itemId}${PROCEDURE_SEPARATOR}${item.itemCatalogId}`,
        };
      }),
    ],
    [procedures],
  );

  const onSubmit = async (data: any) => {
    try {
      if (id) {
        const input: UpdateScheduleInputBodyDto = {
          status: data.status,
          startAt: toIso(data.startAt),
          endAt: toIso(data.endAt),
        };
        await update(id, input);
        notifySuccess('Agendamento atualizado com sucesso!');
      } else {
        const professional = (professionals?.data ?? []).find(
          (item: any) => item.id === data.hostProfessionalId,
        );
        const [itemId, itemCatalogId] = String(data.procedure).split(
          PROCEDURE_SEPARATOR,
        );

        if (!professional?.userId) {
          notifyError('Profissional inválido. Selecione novamente.');
          return;
        }
        if (!itemId || !itemCatalogId) {
          notifyError('Procedimento inválido. Selecione novamente.');
          return;
        }

        const input: CreateScheduleInputBodyDto = {
          hostUserId: professional.userId,
          hostProfessionalId: data.hostProfessionalId,
          patientId: data.patientId,
          itemId,
          itemCatalogId,
          status: data.status,
          startAt: toIso(data.startAt) as string,
          endAt: toIso(data.endAt) as string,
        };
        await create(input);
        notifySuccess('Agendamento criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar agendamento');
    }
  };

  return (
    <FormProvider {...methods}>
      <Card color="contrast" shape="curved" className="overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-muted-200 px-6 py-4 dark:border-muted-800">
          <div className="min-w-0">
            <h2 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
              {isEdit ? 'Editar Agendamento' : 'Novo Agendamento'}
            </h2>
            <p className="truncate text-sm text-muted-400">
              {isEdit
                ? 'Atualize o status e o horário do agendamento'
                : 'Cadastre um novo agendamento'}
            </p>
          </div>
          {onClose && (
            <div className="flex shrink-0 items-center gap-2">
              <IconButton
                type="button"
                size="sm"
                shape="full"
                title="Fechar"
                onClick={onClose}
              >
                <Icon icon="lucide:x" className="h-4 w-4" />
              </IconButton>
            </div>
          )}
        </div>

        {/* Body */}
        {loadingRecord ? (
          <div className="p-6">
            <FormSkeleton
              fields={5}
              className="!border-0 !bg-transparent !p-0 dark:!bg-transparent"
            />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-6 p-6">
              {isEdit ? (
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 lg:col-span-6">
                    <Input
                      label="Profissional"
                      icon="lucide:stethoscope"
                      value={readOnlyInfo.professional ?? '-'}
                      disabled
                      readOnly
                    />
                  </div>
                  <div className="col-span-12 lg:col-span-6">
                    <Input
                      label="Paciente"
                      icon="lucide:user"
                      value={readOnlyInfo.patient ?? '-'}
                      disabled
                      readOnly
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 lg:col-span-6">
                      <Controller
                        name="hostProfessionalId"
                        control={control}
                        render={({ field }) => (
                          <Select
                            label="Profissional"
                            icon="lucide:stethoscope"
                            options={professionalOptions}
                            error={errors.hostProfessionalId?.message as string}
                            {...field}
                          />
                        )}
                      />
                    </div>
                    <div className="col-span-12 lg:col-span-6">
                      <Controller
                        name="patientId"
                        control={control}
                        render={({ field }) => (
                          <Select
                            label="Paciente"
                            icon="lucide:user"
                            options={patientOptions}
                            error={errors.patientId?.message as string}
                            {...field}
                          />
                        )}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12">
                      <Controller
                        name="procedure"
                        control={control}
                        render={({ field }) => (
                          <Select
                            label="Procedimento"
                            icon="lucide:clipboard-list"
                            loading={loadingProcedures}
                            disabled={!selectedProfessionalId}
                            options={procedureOptions}
                            error={errors.procedure?.message as string}
                            {...field}
                          />
                        )}
                      />
                      {!selectedProfessionalId && (
                        <p className="mt-1 font-sans text-[0.75rem] text-muted-400">
                          Selecione um profissional para listar os procedimentos.
                        </p>
                      )}
                    </div>
                  </div>
                </>
              )}

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-6">
                  <Input
                    type="datetime-local"
                    label="Início"
                    icon="lucide:calendar-clock"
                    error={errors.startAt?.message as string}
                    {...methods.register('startAt')}
                  />
                </div>
                <div className="col-span-12 lg:col-span-6">
                  <Input
                    type="datetime-local"
                    label="Término"
                    icon="lucide:calendar-clock"
                    error={errors.endAt?.message as string}
                    {...methods.register('endAt')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-6">
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select
                        label="Status"
                        icon="lucide:activity"
                        options={statusOptions}
                        error={errors.status?.message as string}
                        {...field}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-muted-200 p-6 dark:border-muted-800">
              <div className="flex items-center justify-end gap-x-2">
                <Button
                  type="button"
                  onClick={() => onClose?.()}
                  color="muted"
                  className="h-10"
                  disabled={isSubmitting}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  loading={isSubmitting}
                  className="h-10"
                  disabled={isSubmitting}
                >
                  {isEdit ? 'Atualizar' : 'Criar'} Agendamento
                </Button>
              </div>
            </div>
          </form>
        )}
      </Card>
    </FormProvider>
  );
}
