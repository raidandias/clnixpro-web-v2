import type {
  CreateUserInputBodyDto,
  UpdateUserInputBodyDto,
} from '@/sdk/users/api';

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

import { userSchema, type UserFormValues } from '../../user.schema';
import { useUsers } from '../../use-users.hook';

interface UserFormProps {
  id?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  onDataReceived?: (data: any) => void;
}

const defaultValues: UserFormValues = {
  name: '',
  email: '',
  password: '',
  countryCodePhone: '',
  areaCodePhone: '',
  phoneNumber: '',
  dateOfBirth: '',
};

export default function UserForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: UserFormProps) {
  const { create, update, findById } = useUsers();
  const [loadingUser, setLoadingUser] = useState<boolean>(!!id);

  const isEdit = !!id;

  const methods = useForm<UserFormValues>({
    resolver: yupResolver(userSchema),
    mode: 'onChange',
    context: { isEdit },
    defaultValues,
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  // Em modo de edicao carrega os dados do usuario.
  useEffect(() => {
    async function loadUser() {
      if (!id) {
        setLoadingUser(false);
        return;
      }

      setLoadingUser(true);
      try {
        const data = await findById(id);
        if (data) {
          reset({
            name: data.name ?? '',
            email: data.email ?? '',
            password: '',
            countryCodePhone: data.countryCodePhone ?? '',
            areaCodePhone: data.areaCodePhone ?? '',
            phoneNumber: data.phoneNumber ?? '',
            dateOfBirth: data.dateOfBirth
              ? String(data.dateOfBirth).slice(0, 10)
              : '',
          });
          onDataReceived?.(data);
        }
      } catch (err) {
        console.error('Error loading user:', err);
        notifyError('Erro ao carregar usuario');
      } finally {
        setLoadingUser(false);
      }
    }

    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: UserFormValues) => {
    try {
      if (isEdit && id) {
        const input: UpdateUserInputBodyDto = {
          name: data.name,
          email: data.email,
          countryCodePhone: data.countryCodePhone ?? '',
          areaCodePhone: data.areaCodePhone ?? '',
          phoneNumber: data.phoneNumber ?? '',
          dateOfBirth: data.dateOfBirth || undefined,
        };
        await update(id, input);
        notifySuccess('Usuario atualizado com sucesso!');
      } else {
        const input: CreateUserInputBodyDto = {
          name: data.name,
          email: data.email,
          password: data.password as string,
          countryCodePhone: data.countryCodePhone || undefined,
          areaCodePhone: data.areaCodePhone || undefined,
          phoneNumber: data.phoneNumber || undefined,
          dateOfBirth: data.dateOfBirth || undefined,
        };
        await create(input);
        notifySuccess('Usuario criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar usuario');
    }
  };

  if (loadingUser) {
    return (
      <div className="p-6">
        <FormSkeleton fields={5} />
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
                {isEdit ? 'Editar Usuario' : 'Novo Usuario'}
              </h2>
              <p className="text-sm text-muted-400">
                {isEdit
                  ? 'Atualize as informacoes do usuario'
                  : 'Preencha os dados para cadastrar um novo usuario'}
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
                        placeholder="Nome completo"
                        error={errors.name?.message as string}
                        icon="lucide:user"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="email"
                        label="E-mail"
                        placeholder="email@exemplo.com"
                        error={errors.email?.message as string}
                        icon="lucide:mail"
                      />
                    )}
                  />
                </div>

                {!isEdit && (
                  <div className="col-span-12">
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          type="password"
                          label="Senha"
                          placeholder="Minimo 6 caracteres"
                          error={errors.password?.message as string}
                          icon="lucide:lock"
                        />
                      )}
                    />
                  </div>
                )}

                <div className="col-span-12 md:col-span-4">
                  <Controller
                    name="countryCodePhone"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        label="DDI"
                        placeholder="55"
                        error={errors.countryCodePhone?.message as string}
                        icon="lucide:flag"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-4">
                  <Controller
                    name="areaCodePhone"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        label="DDD"
                        placeholder="11"
                        error={errors.areaCodePhone?.message as string}
                        icon="lucide:hash"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12 md:col-span-4">
                  <Controller
                    name="phoneNumber"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        label="Telefone"
                        placeholder="999999999"
                        error={errors.phoneNumber?.message as string}
                        icon="lucide:phone"
                      />
                    )}
                  />
                </div>

                <div className="col-span-12">
                  <Controller
                    name="dateOfBirth"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="date"
                        label="Data de nascimento"
                        error={errors.dateOfBirth?.message as string}
                        icon="lucide:calendar"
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
                {isEdit ? 'Salvar alteracoes' : 'Criar Usuario'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
