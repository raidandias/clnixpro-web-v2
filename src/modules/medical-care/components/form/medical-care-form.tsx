import type {
  CreateHealthMedicalCareInputBodyDto,
  UpdateHealthMedicalCareInputBodyDto,
} from '@/sdk/medical-care/api';

import { useEffect, useMemo, useState } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import Textarea from '@/components/elements/form/textarea/Textarea';
import { FormSkeleton } from '@/components/elements/base/skeleton';

import { notifyError, notifySuccess } from '@/utils/notify';
import { getCookie } from '@/utils/cookieManager';

import {
  medicalCareSchema,
  MEDICAL_CARE_STATUS_OPTIONS,
} from '../../medical-care.schema';
import { useMedicalCare } from '../../use-medical-care.hook';
import { useProfessional } from '@/modules/professional/use-professional.hook';
import { usePatient } from '@/modules/health-patient/use-patient.hook';
import { useSchedule } from '@/modules/schedule/use-schedule.hook';

interface MedicalCareFormProps {
  id?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  onDataReceived?: (data: any) => void;
}

/**
 * Converte um valor ISO (vindo da API) para o formato aceito pelo
 * input `datetime-local` (YYYY-MM-DDTHH:mm).
 */
function isoToLocalInput(value?: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => `${n}`.padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/**
 * Converte o valor de um input `datetime-local` para ISO 8601 (UTC).
 */
function localInputToIso(value?: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString();
}

/**
 * Extrai o `accountId` do payload do JWT armazenado no cookie `token`.
 */
function getAccountIdFromToken(): string {
  try {
    const token = getCookie('token');
    if (!token) return '';
    const payload = token.split('.')[1];
    if (!payload) return '';
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(
      decodeURIComponent(
        atob(normalized)
          .split('')
          .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
          .join(''),
      ),
    );
    return decoded?.accountId ?? '';
  } catch {
    return '';
  }
}

export default function MedicalCareForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: MedicalCareFormProps) {
  const { create, update, findById } = useMedicalCare();
  const [loadingMedicalCare, setLoadingMedicalCare] = useState<boolean>(!!id);

  // Listas para os selects — o usuário escolhe pelo nome, nunca digita IDs.
  const { professionals, findAll: findProfessionals } = useProfessional();
  const { patients, findAll: findPatients } = usePatient();
  const { schedules, findAll: findSchedules } = useSchedule();

  useEffect(() => {
    findProfessionals({ perPage: '100' }).catch(() => undefined);
    findPatients({ perPage: '100' }).catch(() => undefined);
    findSchedules({ perPage: '100' }).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const professionalOptions = useMemo(
    () => [
      { label: 'Selecione o profissional', value: '' },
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
      { label: 'Selecione o paciente', value: '' },
      ...((patients?.data ?? []).map((item: any) => ({
        label: item.user?.name ?? item.id,
        value: item.id,
      })) as { label: string; value: string }[]),
    ],
    [patients],
  );

  const scheduleOptions = useMemo(
    () => [
      { label: 'Selecione o agendamento (opcional)', value: '' },
      ...((schedules?.data ?? []).map((item: any) => {
        const who = item.patient?.user?.name ?? 'Agendamento';
        const when = item.startAt
          ? new Date(item.startAt).toLocaleString('pt-BR', {
              dateStyle: 'short',
              timeStyle: 'short',
            })
          : '';
        return { label: when ? `${who} — ${when}` : who, value: item.id };
      }) as { label: string; value: string }[]),
    ],
    [schedules],
  );

  const methods = useForm({
    resolver: yupResolver(medicalCareSchema),
    mode: 'onChange',
    defaultValues: {
      professionalId: '',
      patientId: '',
      scheduleId: '',
      description: '',
      observation: '',
      prescription: '',
      status: 'WAITING',
      startAt: '',
      endAt: '',
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  // Em modo de edição carrega os dados do atendimento.
  useEffect(() => {
    async function loadMedicalCare() {
      if (!id) {
        setLoadingMedicalCare(false);
        return;
      }

      setLoadingMedicalCare(true);
      try {
        const data = await findById(id);
        if (data) {
          reset({
            professionalId: data.professionalId ?? '',
            patientId: data.patientId ?? '',
            scheduleId: data.scheduleId ?? '',
            description: data.description ?? '',
            observation: data.observation ?? '',
            prescription: data.prescription ?? '',
            status: data.status ?? 'WAITING',
            startAt: isoToLocalInput(data.startAt),
            endAt: isoToLocalInput(data.endAt),
          });
          onDataReceived?.(data);
        }
      } catch (error) {
        console.error('Error loading medical care:', error);
        notifyError('Erro ao carregar atendimento');
      } finally {
        setLoadingMedicalCare(false);
      }
    }

    loadMedicalCare();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: any) => {
    try {
      if (id) {
        // O back-end de update aceita apenas os campos clínicos / período / status.
        const input: UpdateHealthMedicalCareInputBodyDto = {
          description: data.description,
          observation: data.observation || undefined,
          prescription: data.prescription || undefined,
          status: data.status,
          startAt: localInputToIso(data.startAt),
          endAt: localInputToIso(data.endAt),
        };
        await update(id, input);
        notifySuccess('Atendimento atualizado com sucesso!');
      } else {
        const accountId = getAccountIdFromToken();
        const input: CreateHealthMedicalCareInputBodyDto = {
          ...(accountId ? { accountId } : {}),
          professionalId: data.professionalId,
          patientId: data.patientId,
          scheduleId: data.scheduleId,
          description: data.description,
          observation: data.observation || undefined,
          prescription: data.prescription || undefined,
          status: data.status,
          startAt: localInputToIso(data.startAt),
          endAt: localInputToIso(data.endAt),
        };
        await create(input);
        notifySuccess('Atendimento criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar atendimento');
    }
  };

  if (loadingMedicalCare) {
    return (
      <div className="p-6">
        <FormSkeleton fields={6} />
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto w-full">
        <Card color="contrast">
          <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
            <div>
              <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                {id ? 'Editar Atendimento' : 'Novo Atendimento'}
              </h2>
              <p className="text-sm text-muted-400">
                {id
                  ? 'Atualize as informações do atendimento'
                  : 'Registre um novo atendimento médico'}
              </p>
            </div>
            {onClose && (
              <IconButton
                type="button"
                size="sm"
                shape="full"
                onClick={() => onClose()}
                disabled={isSubmitting}
              >
                <Icon icon="lucide:x" className="h-4 w-4" />
              </IconButton>
            )}
          </div>

          <div className="max-h-[70vh] overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="professionalId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Profissional"
                        options={professionalOptions}
                        error={errors.professionalId?.message as string}
                        icon="lucide:stethoscope"
                        disabled={!!id}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="patientId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Paciente"
                        options={patientOptions}
                        error={errors.patientId?.message as string}
                        icon="lucide:user"
                        disabled={!!id}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="scheduleId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Agendamento"
                        options={scheduleOptions}
                        error={errors.scheduleId?.message as string}
                        icon="lucide:calendar"
                        disabled={!!id}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Status"
                        icon="lucide:activity"
                        error={errors.status?.message as string}
                        options={MEDICAL_CARE_STATUS_OPTIONS}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="startAt"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="datetime-local"
                        label="Início"
                        error={errors.startAt?.message as string}
                        icon="lucide:clock"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="endAt"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="datetime-local"
                        label="Término"
                        error={errors.endAt?.message as string}
                        icon="lucide:clock"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="description"
                    control={control}
                    render={({ field }) => (
                      <Textarea
                        {...field}
                        label="Descrição"
                        placeholder="Notas clínicas do atendimento"
                        error={errors.description?.message as string}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="observation"
                    control={control}
                    render={({ field }) => (
                      <Textarea
                        {...field}
                        label="Observação"
                        placeholder="Observações adicionais (opcional)"
                        error={errors.observation?.message as string}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="prescription"
                    control={control}
                    render={({ field }) => (
                      <Textarea
                        {...field}
                        label="Prescrição"
                        placeholder="Prescrição emitida (opcional)"
                        error={errors.prescription?.message as string}
                      />
                    )}
                  />
                </div>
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
                {id ? 'Salvar Alterações' : 'Criar Atendimento'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
