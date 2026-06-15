import type {
  CreateProfessionalWithUserInputBodyDto,
  UpdateProfessionalInputBodyDto,
} from '@/sdk/professionals/api';

import { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Modal from '@/components/elements/base/modal/Modal';
import { FormSkeleton } from '@/components/elements/base/skeleton';

import { formatDate } from '@/utils/date';
import { notifyError, notifySuccess } from '@/utils/notify';

import ProfessionalInput from './input/professional-input';
import { professionalSchema } from '../../professional.schema';
import { useProfessional } from '../../use-professional.hook';
import ProfessionalItemForm from '@/modules/professional-item/components/form/professional-item.form';

interface ProfessionalFormProps {
  /** Quando informado, o formulário entra em modo de edição. */
  id?: string;
  /** Chamado após salvar com sucesso (criação ou edição). */
  onSuccess?: () => void;
  /** Chamado ao cancelar/fechar o formulário (sem navegação). */
  onClose?: () => void;
  /** Recebe o registro carregado em modo de edição. */
  onDataReceived?: (data: any) => void;
}

export default function ProfessionalForm({
  id,
  onSuccess,
  onClose,
  onDataReceived,
}: ProfessionalFormProps) {
  const { create, update, findById } = useProfessional();
  const isEdit = !!id;
  const [isItemsModalOpen, setIsItemsModalOpen] = useState(false);
  const [loadingRecord, setLoadingRecord] = useState(isEdit);

  const methods = useForm({
    resolver: yupResolver(professionalSchema),
    context: { isEdit },
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      ocupation: '',
      dateOfBirth: '',
      photo: '',
      countryCodePhone: '',
      areaCodePhone: '',
      phoneNumber: '',
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    let active = true;

    async function loadProfessional() {
      if (!id) {
        setLoadingRecord(false);
        return;
      }

      setLoadingRecord(true);
      try {
        const professional = await findById(id);
        if (!active) return;
        if (professional) {
          const formData = {
            name: professional.user.name,
            email: professional.user.email,
            password: '',
            ocupation: professional.ocupation,
            dateOfBirth: professional.user.dateOfBirth
              ? formatDate(professional.user.dateOfBirth)
              : '',
            photo: professional.user.photo || '',
            countryCodePhone: professional.user.countryCodePhone || '',
            areaCodePhone: professional.user.areaCodePhone || '',
            phoneNumber: professional.user.phoneNumber || '',
          };
          reset(formData);
          onDataReceived?.(professional);
        }
      } catch (error) {
        console.error('Error loading professional:', error);
        notifyError('Erro ao carregar profissional');
      } finally {
        if (active) setLoadingRecord(false);
      }
    }

    loadProfessional();

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onSubmit = async (data: any) => {
    try {
      if (id) {
        // O endpoint de update do profissional aceita apenas `ocupation`
        // (UpdateProfessionalInputBodyDto). Os demais campos (dateOfBirth, photo,
        // telefone) só existem na criação; enviá-los aqui seria rejeitado/ignorado
        // pelo back-end. Quando o back-end expor esses campos no update, basta
        // regenerar o SDK e reincluí-los aqui.
        const input: UpdateProfessionalInputBodyDto = {
          ocupation: data.ocupation,
        };
        await update(id, input);
        notifySuccess('Profissional atualizado com sucesso!');
      } else {
        const input: CreateProfessionalWithUserInputBodyDto = {
          name: data.name,
          email: data.email,
          password: data.password,
          ocupation: data.ocupation,
          dateOfBirth: data.dateOfBirth,
          photo: data.photo,
          countryCodePhone: data.countryCodePhone,
          areaCodePhone: data.areaCodePhone,
          phoneNumber: data.phoneNumber,
        };
        await create(input);
        notifySuccess('Profissional criado com sucesso!');
      }
      onSuccess?.();
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar profissional');
    }
  };

  return (
    <FormProvider {...methods}>
      <Card color="contrast" shape="curved" className="overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-muted-200 px-6 py-4 dark:border-muted-800">
          <div className="min-w-0">
            <h2 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
              {isEdit ? 'Editar Profissional' : 'Novo Profissional'}
            </h2>
            <p className="truncate text-sm text-muted-400">
              {isEdit
                ? 'Atualize as informações do profissional'
                : 'Cadastre um novo profissional de saúde'}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {isEdit && (
              <IconButton
                type="button"
                size="sm"
                shape="full"
                title="Gerenciar procedimentos vinculados"
                onClick={() => setIsItemsModalOpen(true)}
              >
                <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
              </IconButton>
            )}
            {onClose && (
              <IconButton
                type="button"
                size="sm"
                shape="full"
                title="Fechar"
                onClick={onClose}
              >
                <Icon icon="lucide:x" className="h-4 w-4" />
              </IconButton>
            )}
          </div>
        </div>

        {/* Body */}
        {loadingRecord ? (
          <div className="p-6">
            <FormSkeleton fields={5} className="!border-0 !bg-transparent !p-0 dark:!bg-transparent" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="p-6">
              <ProfessionalInput isEdit={isEdit} />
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
                  {isEdit ? 'Atualizar' : 'Criar'} Profissional
                </Button>
              </div>
            </div>
          </form>
        )}
      </Card>

      {/* Modal de procedimentos vinculados (apenas em edição) */}
      <Modal
        open={isItemsModalOpen}
        onBackdropClick={() => setIsItemsModalOpen(false)}
        size="2xl"
      >
        <Card shape="smooth">
          <div className="flex items-center justify-between p-4 md:p-6">
            <p className="font-sans text-lg font-medium text-muted-900 dark:text-white">
              Procedimentos vinculados
            </p>
            <IconButton
              size="md"
              shape="full"
              onClick={() => setIsItemsModalOpen(false)}
            >
              <Icon icon="lucide:x" className="h-4 w-4" />
            </IconButton>
          </div>
          {id && <ProfessionalItemForm professionalId={id} />}
          <div className="p-4 md:p-6">
            <div className="flex w-full justify-end gap-2">
              <Button
                shape="smooth"
                onClick={() => setIsItemsModalOpen(false)}
                color="danger"
              >
                Fechar
              </Button>
            </div>
          </div>
        </Card>
      </Modal>
    </FormProvider>
  );
}
