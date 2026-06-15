import type {
  CreateOrderInputBodyDto,
  UpdateOrderInputBodyDto,
  CreateOrderInputBodyDtoStatusEnum,
  UpdateOrderInputBodyDtoStatusEnum,
} from '@/sdk/orders/api';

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
import { getCookie } from '@/utils/cookieManager';

import { orderSchema, ORDER_STATUS_OPTIONS } from '../../orders.schema';
import { useOrders } from '../../use-orders.hook';
import { usePatient } from '@/modules/health-patient/use-patient.hook';
import HealthInsuranceService from '@/service/HealthInsuranceService';

interface OrderFormProps {
  id?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  onDataReceived?: (data: any) => void;
}

/**
 * Extrai o `accountId` do payload do JWT armazenado no cookie `token`.
 * O back-end inclui essa claim no access_token.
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

export default function OrderForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: OrderFormProps) {
  const { create, update, findById } = useOrders();
  const [loadingOrder, setLoadingOrder] = useState<boolean>(!!id);

  const isEdit = !!id;

  // Listas para os selects — o usuário escolhe pelo nome, nunca digita IDs.
  const { patients, findAll: findPatients } = usePatient();
  const [insurances, setInsurances] = useState<any[]>([]);

  useEffect(() => {
    findPatients({ perPage: '100' }).catch(() => undefined);
    HealthInsuranceService.findAll({ page: '1', perPage: '100' })
      .then((res: any) => setInsurances(res?.data ?? []))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const insuranceOptions = useMemo(
    () => [
      { label: 'Sem convênio', value: '' },
      ...(insurances.map((item: any) => ({
        label: item.name ?? item.id,
        value: item.id,
      })) as { label: string; value: string }[]),
    ],
    [insurances],
  );

  const methods = useForm({
    resolver: yupResolver(orderSchema),
    mode: 'onChange',
    defaultValues: {
      patientId: '',
      healthInsuranceId: '',
      status: 'WAITING',
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  // Em modo de edição carrega os dados do pedido.
  useEffect(() => {
    async function loadOrder() {
      if (!id) {
        setLoadingOrder(false);
        return;
      }

      setLoadingOrder(true);
      try {
        const order = await findById(id);
        if (order) {
          reset({
            patientId: order.patientId ?? '',
            healthInsuranceId: order.healthInsuranceId ?? '',
            status: order.status ?? 'WAITING',
          });
          onDataReceived?.(order);
        }
      } catch (error) {
        console.error('Error loading order:', error);
        notifyError('Erro ao carregar pedido');
      } finally {
        setLoadingOrder(false);
      }
    }

    loadOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: any) => {
    try {
      const healthInsuranceId =
        data.healthInsuranceId && data.healthInsuranceId.trim() !== ''
          ? data.healthInsuranceId
          : null;

      if (isEdit) {
        // O back-end permite atualizar apenas status e convênio.
        const input: UpdateOrderInputBodyDto = {
          status: data.status as UpdateOrderInputBodyDtoStatusEnum,
          healthInsuranceId,
        };
        await update(id as string, input);
        notifySuccess('Pedido atualizado com sucesso!');
      } else {
        const accountId = getAccountIdFromToken();
        const input: CreateOrderInputBodyDto = {
          patientId: data.patientId,
          status: data.status as CreateOrderInputBodyDtoStatusEnum,
          healthInsuranceId,
          ...(accountId ? { accountId } : {}),
        };
        await create(input);
        notifySuccess('Pedido criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar pedido');
    }
  };

  if (loadingOrder) {
    return (
      <div className="p-6">
        <FormSkeleton fields={3} />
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
                {isEdit ? 'Editar Pedido' : 'Novo Pedido'}
              </h2>
              <p className="text-sm text-muted-400">
                {isEdit
                  ? 'Atualize o status e o convênio do pedido'
                  : 'Crie um novo pedido para um paciente'}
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

          <div className="p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12">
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
                        disabled={isEdit}
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="healthInsuranceId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        value={field.value ?? ''}
                        label="Convênio (opcional)"
                        options={insuranceOptions}
                        error={errors.healthInsuranceId?.message as string}
                        icon="lucide:shield"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Status"
                        options={ORDER_STATUS_OPTIONS}
                        error={errors.status?.message as string}
                        icon="lucide:flag"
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
                {isEdit ? 'Salvar Alterações' : 'Criar Pedido'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
