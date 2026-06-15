import type {
  CreateSupplierInputBodyDto,
  UpdateSupplierInputBodyDto,
} from '@/sdk/financial/api';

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

import { supplierSchema } from '../../supplier.schema';
import { useSupplier } from '../../use-supplier.hook';

interface SupplierFormProps {
  id?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  onDataReceived?: (data: any) => void;
}

interface SupplierFormValues {
  name: string;
  email?: string | null;
  phone?: string | null;
}

export default function SupplierForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: SupplierFormProps) {
  const { create, update, findById } = useSupplier();
  const [loadingSupplier, setLoadingSupplier] = useState<boolean>(!!id);

  const methods = useForm<SupplierFormValues>({
    resolver: yupResolver(supplierSchema) as any,
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  // Em modo de edição carrega os dados do fornecedor.
  useEffect(() => {
    async function loadSupplier() {
      if (!id) {
        setLoadingSupplier(false);
        return;
      }

      setLoadingSupplier(true);
      try {
        const supplier = await findById(id);
        if (supplier) {
          reset({
            name: supplier.name ?? '',
            email: supplier.email ?? '',
            phone: supplier.phone ?? '',
          });
          onDataReceived?.(supplier);
        }
      } catch (error) {
        console.error('Error loading supplier:', error);
        notifyError('Erro ao carregar fornecedor');
      } finally {
        setLoadingSupplier(false);
      }
    }

    loadSupplier();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: SupplierFormValues) => {
    try {
      if (id) {
        const input: UpdateSupplierInputBodyDto = {
          name: data.name,
          email: data.email || null,
          phone: data.phone || null,
        };
        await update(id, input);
        notifySuccess('Fornecedor atualizado com sucesso!');
      } else {
        const input: CreateSupplierInputBodyDto = {
          name: data.name,
          email: data.email || null,
          phone: data.phone || null,
        };
        await create(input);
        notifySuccess('Fornecedor criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar fornecedor');
    }
  };

  if (loadingSupplier) {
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
                {id ? 'Editar Fornecedor' : 'Novo Fornecedor'}
              </h2>
              <p className="text-sm text-muted-400">
                {id
                  ? 'Atualize as informações do fornecedor'
                  : 'Cadastre um novo fornecedor da sua clínica'}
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
                        value={field.value ?? ''}
                        label="Nome"
                        placeholder="Nome do fornecedor"
                        error={errors.name?.message as string}
                        icon="lucide:building-2"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        label="E-mail"
                        placeholder="email@exemplo.com"
                        error={errors.email?.message as string}
                        icon="lucide:mail"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        label="Telefone"
                        placeholder="(00) 00000-0000"
                        error={errors.phone?.message as string}
                        icon="lucide:phone"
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
                {id ? 'Salvar Alterações' : 'Criar Fornecedor'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
