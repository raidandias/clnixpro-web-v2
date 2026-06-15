import type {
  CreateBenefitInputBodyDto,
  UpdateBenefitInputBodyDto,
} from '@/sdk/benefits/api';

import { useEffect, useState } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Input from '@/components/elements/form/input/Input';
import { FormSkeleton } from '@/components/elements/base/skeleton';

import { notifyError, notifySuccess } from '@/utils/notify';
import { getCookie } from '@/utils/cookieManager';

import { benefitSchema } from '../../benefit.schema';
import { useBenefit } from '../../use-benefit.hook';

interface BenefitFormProps {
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

export default function BenefitForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: BenefitFormProps) {
  const { create, update, findById } = useBenefit();
  const [loadingBenefit, setLoadingBenefit] = useState<boolean>(!!id);

  const methods = useForm({
    resolver: yupResolver(benefitSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      description: '',
      valuePrice: 0,
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  // Em modo de edição carrega os dados do benefício.
  useEffect(() => {
    async function loadBenefit() {
      if (!id) {
        setLoadingBenefit(false);
        return;
      }

      setLoadingBenefit(true);
      try {
        const data = await findById(id);
        if (data) {
          reset({
            name: data.name ?? '',
            description: data.description ?? '',
            valuePrice: data.valuePrice ?? 0,
          });
          onDataReceived?.(data);
        }
      } catch (error) {
        console.error('Error loading benefit:', error);
        notifyError('Erro ao carregar benefício');
      } finally {
        setLoadingBenefit(false);
      }
    }

    loadBenefit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: any) => {
    try {
      if (id) {
        const input: UpdateBenefitInputBodyDto = {
          name: data.name,
          description: data.description,
          valuePrice: Number(data.valuePrice),
        };
        await update(id, input);
        notifySuccess('Benefício atualizado com sucesso!');
      } else {
        const input: CreateBenefitInputBodyDto = {
          accountId: getAccountIdFromToken() || undefined,
          name: data.name,
          description: data.description,
          valuePrice: Number(data.valuePrice),
        };
        await create(input);
        notifySuccess('Benefício criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar benefício');
    }
  };

  if (loadingBenefit) {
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
                {id ? 'Editar Benefício' : 'Novo Benefício'}
              </h2>
              <p className="text-sm text-muted-400">
                {id
                  ? 'Atualize as informações do benefício'
                  : 'Cadastre um novo benefício para os pacientes'}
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
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        label="Nome"
                        placeholder="Nome do benefício"
                        error={errors.name?.message as string}
                        icon="ph:gift-duotone"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="description"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        label="Descrição"
                        placeholder="Descrição do benefício"
                        error={errors.description?.message as string}
                        icon="lucide:align-left"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="valuePrice"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="number"
                        step="0.01"
                        min="0"
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(
                            e.target.value === ''
                              ? undefined
                              : Number(e.target.value),
                          )
                        }
                        label="Valor (R$)"
                        placeholder="0,00"
                        error={errors.valuePrice?.message as string}
                        icon="lucide:dollar-sign"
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
                color="primary"
                loading={isSubmitting}
                className="h-10"
                disabled={isSubmitting}
              >
                {id ? 'Salvar Alterações' : 'Criar Benefício'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
