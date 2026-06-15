import type { CreatePatientInputBodyDto } from '@/sdk/health-patient/api';
import type { CreateUserInputBodyDto } from '@/sdk/users/api';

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

import { patientSchema } from '../../patient.schema';
import { usePatient } from '../../use-patient.hook';
import { UsersService } from '@/modules/users/users.service';

interface PatientFormProps {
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

export default function PatientForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: PatientFormProps) {
  const { create, findById } = usePatient();
  const isEdit = !!id;
  const [loadingPatient, setLoadingPatient] = useState<boolean>(isEdit);

  const methods = useForm({
    resolver: yupResolver(patientSchema),
    context: { isEdit },
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      dateOfBirth: '',
      countryCodePhone: '',
      areaCodePhone: '',
      phoneNumber: '',
      accountId: '',
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = methods;

  // No cadastro, o accountId vem automaticamente da conta logada (token).
  useEffect(() => {
    if (!isEdit) {
      const accountId = getAccountIdFromToken();
      if (accountId) setValue('accountId', accountId, { shouldValidate: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit]);

  // Em modo de edição/visualização carrega os dados do paciente (somente leitura).
  useEffect(() => {
    async function loadPatient() {
      if (!id) {
        setLoadingPatient(false);
        return;
      }

      setLoadingPatient(true);
      try {
        const patient = await findById(id);
        if (patient) {
          reset({
            name: patient.user?.name ?? '',
            email: patient.user?.email ?? '',
            password: '',
            dateOfBirth: patient.user?.dateOfBirth
              ? String(patient.user.dateOfBirth).slice(0, 10)
              : '',
            countryCodePhone: patient.user?.countryCodePhone ?? '',
            areaCodePhone: patient.user?.areaCodePhone ?? '',
            phoneNumber: patient.user?.phoneNumber ?? '',
            accountId: patient.accountId ?? '',
          });
          onDataReceived?.(patient);
        }
      } catch (error) {
        console.error('Error loading patient:', error);
        notifyError('Erro ao carregar paciente');
      } finally {
        setLoadingPatient(false);
      }
    }

    loadPatient();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Cria o USUÁRIO (pessoa) e, com o id retornado, cria o paciente — sem ID manual.
  const onSubmit = async (data: any) => {
    try {
      const userPayload: CreateUserInputBodyDto = {
        name: data.name,
        email: data.email,
        password: data.password,
        dateOfBirth: data.dateOfBirth || undefined,
        countryCodePhone: data.countryCodePhone || undefined,
        areaCodePhone: data.areaCodePhone || undefined,
        phoneNumber: data.phoneNumber || undefined,
      };

      const createdUser: any = await UsersService.create(userPayload);
      const userId = createdUser?.id;
      if (!userId) {
        throw new Error('Não foi possível obter o usuário criado.');
      }

      const accountId = data.accountId || getAccountIdFromToken();
      const input: CreatePatientInputBodyDto = { userId, accountId };
      await create(input);

      notifySuccess('Paciente criado com sucesso!');
      onSuccess?.();
    } catch (error: any) {
      notifyError(
        error?.error?.message ||
          error?.message ||
          'Erro ao salvar paciente',
      );
    }
  };

  if (loadingPatient) {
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
                {isEdit ? 'Detalhes do Paciente' : 'Novo Paciente'}
              </h2>
              <p className="text-sm text-muted-400">
                {isEdit
                  ? 'Visualize as informações do paciente'
                  : 'Cadastre a pessoa — o usuário é criado automaticamente'}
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
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12">
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      label="Nome"
                      placeholder="Nome completo do paciente"
                      error={errors.name?.message as string}
                      icon="lucide:user"
                      disabled={isEdit}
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
                      type="email"
                      label="E-mail"
                      placeholder="email@exemplo.com"
                      error={errors.email?.message as string}
                      icon="lucide:mail"
                      disabled={isEdit}
                    />
                  )}
                />
              </div>

              {!isEdit && (
                <div className="col-span-12 md:col-span-6">
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="password"
                        label="Senha"
                        placeholder="Senha de acesso"
                        error={errors.password?.message as string}
                        icon="lucide:lock"
                      />
                    )}
                  />
                </div>
              )}

              <div className="col-span-12 md:col-span-6">
                <Controller
                  name="dateOfBirth"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      type="date"
                      label="Data de nascimento"
                      error={errors.dateOfBirth?.message as string}
                      icon="lucide:calendar"
                      disabled={isEdit}
                    />
                  )}
                />
              </div>

              <div className="col-span-4 md:col-span-2">
                <Controller
                  name="countryCodePhone"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      label="DDI"
                      placeholder="55"
                      error={errors.countryCodePhone?.message as string}
                      disabled={isEdit}
                    />
                  )}
                />
              </div>

              <div className="col-span-8 md:col-span-2">
                <Controller
                  name="areaCodePhone"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      label="DDD"
                      placeholder="11"
                      error={errors.areaCodePhone?.message as string}
                      disabled={isEdit}
                    />
                  )}
                />
              </div>

              <div className="col-span-12 md:col-span-8">
                <Controller
                  name="phoneNumber"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      label="Telefone"
                      placeholder="99999-9999"
                      error={errors.phoneNumber?.message as string}
                      icon="lucide:phone"
                      disabled={isEdit}
                    />
                  )}
                />
              </div>

              {/* accountId vem automaticamente da conta logada (JWT); não é exposto ao usuário. */}
              <Controller
                name="accountId"
                control={control}
                render={({ field }) => <input type="hidden" {...field} />}
              />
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
                {isEdit ? 'Fechar' : 'Cancelar'}
              </Button>
              {!isEdit && (
                <Button
                  type="submit"
                  loading={isSubmitting}
                  className="h-10"
                  disabled={isSubmitting}
                >
                  Criar Paciente
                </Button>
              )}
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
