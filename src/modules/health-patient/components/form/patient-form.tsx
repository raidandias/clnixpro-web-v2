import type { CreatePatientInputBodyDto } from '@/sdk/health-patient/api';

import { useEffect } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/router';

import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import Input from '@/components/elements/form/input/Input';

import { notifyError, notifySuccess } from '@/utils/notify';
import { getCookie } from '@/utils/cookieManager';

import { patientSchema } from '../../patient.schema';
import { usePatient } from '../../use-patient.hook';

interface PatientFormProps {
  id?: string;
  onSuccess?: () => void;
  onDataReceived?: (data: any) => void;
}

/**
 * Extrai o `accountId` do payload do JWT armazenado no cookie `token`.
 * O back-end inclui essa claim no access_token (vide RefreshAuthInputBodyDto).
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
  onDataReceived,
}: PatientFormProps) {
  const router = useRouter();
  const { create, findById } = usePatient();

  const methods = useForm({
    resolver: yupResolver(patientSchema),
    mode: 'onChange',
    defaultValues: {
      userId: '',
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

  // Preenche o accountId a partir do token no cadastro.
  useEffect(() => {
    if (!id) {
      const accountId = getAccountIdFromToken();
      if (accountId) {
        setValue('accountId', accountId, { shouldValidate: true });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Em modo de edição carrega os dados do paciente.
  useEffect(() => {
    async function loadPatient() {
      if (!id) return;

      try {
        const patient = await findById(id);
        if (patient) {
          reset({
            userId: patient.userId ?? '',
            accountId: patient.accountId ?? '',
          });
          onDataReceived?.(patient);
        }
      } catch (error) {
        console.error('Error loading patient:', error);
        notifyError('Erro ao carregar paciente');
      }
    }

    loadPatient();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: any) => {
    try {
      // A API de Pacientes expõe apenas a criação (vincula um usuário existente
      // a uma conta). Quando o back-end disponibilizar o update, basta regenerar
      // o SDK e adicionar a chamada aqui.
      const input: CreatePatientInputBodyDto = {
        userId: data.userId,
        accountId: data.accountId,
      };
      await create(input);
      notifySuccess('Paciente criado com sucesso!');
      onSuccess?.();
      router.back();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar paciente');
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto w-full">
        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <Card color="contrast">
            <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
              <div>
                <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                  {id ? 'Editar Paciente' : 'Novo Paciente'}
                </h2>
                <p className="text-sm text-muted-400">
                  {id
                    ? 'Visualize as informações do paciente'
                    : 'Vincule um usuário existente como paciente'}
                </p>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12">
                    <Controller
                      name="userId"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="ID do Usuário"
                          placeholder="ID do usuário a ser vinculado"
                          error={errors.userId?.message as string}
                          icon="lucide:user"
                          disabled={!!id}
                        />
                      )}
                    />
                  </div>

                  <div className="col-span-12">
                    <Controller
                      name="accountId"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="ID da Conta"
                          placeholder="ID da conta"
                          error={errors.accountId?.message as string}
                          icon="lucide:building"
                          disabled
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
                  onClick={() => router.back()}
                  color="muted"
                  className="h-10"
                  disabled={isSubmitting}
                >
                  {id ? 'Voltar' : 'Cancelar'}
                </Button>
                {!id && (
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
        </div>
      </form>
    </FormProvider>
  );
}
