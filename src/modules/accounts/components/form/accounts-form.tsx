import type {
  CreateAccountInputBodyDto,
  UpdateAccountInputBodyDto,
} from '@/sdk/accounts/api';

import { useEffect, useState } from 'react';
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

import {
  accountSchema,
  ACCOUNT_STATUS_OPTIONS,
  ACCOUNT_DOCUMENT_TYPE_OPTIONS,
} from '../../accounts.schema';
import { useAccounts } from '../../use-accounts.hook';

interface AccountsFormProps {
  id?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  onDataReceived?: (data: any) => void;
}

const defaultValues = {
  name: '',
  corporateName: '',
  fantasyName: '',
  segment: '',
  document: '',
  documentType: 'CNPJ',
  domain: '',
  email: '',
  status: 'ENABLED',
  zipCode: '',
  street: '',
  neighborhood: '',
  city: '',
  state: '',
  country: '',
  complement: '',
  countryCodePhone: '',
  areaCodePhone: '',
  phoneNumber: '',
};

export default function AccountsForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: AccountsFormProps) {
  const { create, update, findById } = useAccounts();
  const [loadingAccount, setLoadingAccount] = useState<boolean>(!!id);

  const methods = useForm({
    resolver: yupResolver(accountSchema),
    mode: 'onChange',
    defaultValues,
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  // Em modo de edição carrega os dados da conta.
  useEffect(() => {
    async function loadAccount() {
      if (!id) {
        setLoadingAccount(false);
        return;
      }

      setLoadingAccount(true);
      try {
        const account = await findById(id);
        if (account) {
          reset({
            name: account.name ?? '',
            corporateName: account.corporateName ?? '',
            fantasyName: account.fantasyName ?? '',
            segment: account.segment ?? '',
            document: account.document ?? '',
            documentType: account.documentType ?? 'CNPJ',
            domain: account.domain ?? '',
            email: account.email ?? '',
            status: account.status ?? 'ENABLED',
            zipCode: account.zipCode ?? '',
            street: account.street ?? '',
            neighborhood: account.neighborhood ?? '',
            city: account.city ?? '',
            state: account.state ?? '',
            country: account.country ?? '',
            complement: account.complement ?? '',
            countryCodePhone: account.countryCodePhone ?? '',
            areaCodePhone: account.areaCodePhone ?? '',
            phoneNumber: account.phoneNumber ?? '',
          });
          onDataReceived?.(account);
        }
      } catch (error) {
        console.error('Error loading account:', error);
        notifyError('Erro ao carregar conta');
      } finally {
        setLoadingAccount(false);
      }
    }

    loadAccount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: any) => {
    try {
      const payload = {
        name: data.name,
        corporateName: data.corporateName,
        fantasyName: data.fantasyName,
        segment: data.segment,
        document: data.document,
        documentType: data.documentType,
        domain: data.domain,
        email: data.email,
        status: data.status,
        zipCode: data.zipCode ?? '',
        street: data.street ?? '',
        neighborhood: data.neighborhood ?? '',
        city: data.city ?? '',
        state: data.state ?? '',
        country: data.country ?? '',
        complement: data.complement ?? '',
        countryCodePhone: data.countryCodePhone ?? '',
        areaCodePhone: data.areaCodePhone ?? '',
        phoneNumber: data.phoneNumber ?? '',
      };

      if (id) {
        await update(id, payload as UpdateAccountInputBodyDto);
        notifySuccess('Conta atualizada com sucesso!');
      } else {
        await create(payload as CreateAccountInputBodyDto);
        notifySuccess('Conta criada com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar conta');
    }
  };

  if (loadingAccount) {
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
                {id ? 'Editar Conta' : 'Nova Conta'}
              </h2>
              <p className="text-sm text-muted-400">
                {id
                  ? 'Atualize as informações da conta'
                  : 'Preencha os dados para cadastrar uma nova conta'}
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

          <div className="max-h-[65vh] overflow-y-auto p-6">
            <div className="space-y-6">
              {/* Dados principais */}
              <div>
                <h3 className="mb-3 font-sans text-sm font-medium text-muted-600 dark:text-muted-300">
                  Dados principais
                </h3>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Nome"
                          placeholder="Nome da conta"
                          error={errors.name?.message as string}
                          icon="ph:buildings-duotone"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="fantasyName"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Nome fantasia"
                          placeholder="Nome fantasia"
                          error={errors.fantasyName?.message as string}
                          icon="lucide:store"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="corporateName"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Razão social"
                          placeholder="Razão social"
                          error={errors.corporateName?.message as string}
                          icon="lucide:file-text"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="segment"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Segmento"
                          placeholder="Segmento de atuação"
                          error={errors.segment?.message as string}
                          icon="lucide:tag"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <Controller
                      name="documentType"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          label="Tipo de documento"
                          options={ACCOUNT_DOCUMENT_TYPE_OPTIONS}
                          error={errors.documentType?.message as string}
                          icon="lucide:id-card"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <Controller
                      name="document"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Documento"
                          placeholder="Número do documento"
                          error={errors.document?.message as string}
                          icon="lucide:hash"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <Controller
                      name="status"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          label="Status"
                          options={ACCOUNT_STATUS_OPTIONS}
                          error={errors.status?.message as string}
                          icon="lucide:activity"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="domain"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Domínio"
                          placeholder="exemplo.com.br"
                          error={errors.domain?.message as string}
                          icon="lucide:globe"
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
                          label="E-mail"
                          placeholder="contato@exemplo.com.br"
                          error={errors.email?.message as string}
                          icon="lucide:mail"
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Contato */}
              <div>
                <h3 className="mb-3 font-sans text-sm font-medium text-muted-600 dark:text-muted-300">
                  Contato
                </h3>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-4 md:col-span-2">
                    <Controller
                      name="countryCodePhone"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="DDI"
                          placeholder="55"
                          error={errors.countryCodePhone?.message as string}
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-4 md:col-span-2">
                    <Controller
                      name="areaCodePhone"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="DDD"
                          placeholder="11"
                          error={errors.areaCodePhone?.message as string}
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
                          label="Telefone"
                          placeholder="999999999"
                          error={errors.phoneNumber?.message as string}
                          icon="lucide:phone"
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Endereço */}
              <div>
                <h3 className="mb-3 font-sans text-sm font-medium text-muted-600 dark:text-muted-300">
                  Endereço
                </h3>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-4">
                    <Controller
                      name="zipCode"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="CEP"
                          placeholder="00000-000"
                          error={errors.zipCode?.message as string}
                          icon="lucide:map-pin"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-8">
                    <Controller
                      name="street"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Logradouro"
                          placeholder="Rua, avenida..."
                          error={errors.street?.message as string}
                          icon="lucide:milestone"
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="neighborhood"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Bairro"
                          placeholder="Bairro"
                          error={errors.neighborhood?.message as string}
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="complement"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Complemento"
                          placeholder="Sala, andar..."
                          error={errors.complement?.message as string}
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Controller
                      name="city"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Cidade"
                          placeholder="Cidade"
                          error={errors.city?.message as string}
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-6 md:col-span-3">
                    <Controller
                      name="state"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="Estado"
                          placeholder="UF"
                          error={errors.state?.message as string}
                        />
                      )}
                    />
                  </div>
                  <div className="col-span-6 md:col-span-3">
                    <Controller
                      name="country"
                      control={control}
                      render={({ field }) => (
                        <Input
                          {...field}
                          label="País"
                          placeholder="Brasil"
                          error={errors.country?.message as string}
                        />
                      )}
                    />
                  </div>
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
                {id ? 'Salvar Alterações' : 'Criar Conta'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
