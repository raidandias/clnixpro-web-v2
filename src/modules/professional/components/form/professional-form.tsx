import type {
  CreateProfessionalWithUserInputBodyDto,
  UpdateProfessionalInputBodyDto,
} from '@/sdk/professionals/api';

import { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/router';

import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';

import { formatDate } from '@/utils/date';
import { notifyError, notifySuccess } from '@/utils/notify';

import ProfessionalInput from './input/professional-input';
import { professionalSchema } from '../../professional.schema';
import { useProfessional } from '../../use-professional.hook';
import Modal from '@/components/elements/base/modal/Modal';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import { Icon } from '@iconify/react';
import ProfessionalItemForm from '@/modules/professional-item/components/form/professional-item.form';

interface ProfessionalFormProps {
  id?: string;
  onSuccess?: () => void;
  onDataReceived?: (data: any) => void;
}

export default function ProfessionalForm({
  id,
  onSuccess,
  onDataReceived,
}: ProfessionalFormProps) {
  const router = useRouter();
  const { create, update, findById } = useProfessional();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const methods = useForm({
    resolver: yupResolver(professionalSchema),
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
    async function loadProfessional() {
      if (!id) return;

      try {
        const professional = await findById(id);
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
          if (onDataReceived) {
            onDataReceived(professional);
          }
        }
      } catch (error) {
        console.error('Error loading professional:', error);
        notifyError('Erro ao carregar profissional');
      }
    }

    loadProfessional();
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
        onSuccess?.();
        router.back();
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
        onSuccess?.();
        router.back();
      }
    } catch (error: any) {
      notifyError(error?.error?.message || 'Erro ao salvar profissional');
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
                  {id ? 'Editar Procedimento' : 'Novo Procedimento'}
                </h2>
                <p className="text-sm text-muted-400">
                  {id ? 'Atualize as informações do procedimento' : 'Cadastre um novo procedimento'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <IconButton type="button" size="sm" onClick={() => setIsModalOpen(true)}>
                  <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
                </IconButton>
              </div>
            </div>

            <div className="p-6">
              <ProfessionalInput />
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
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  loading={isSubmitting}
                  className="h-10"
                  disabled={isSubmitting}
                >
                  {id ? 'Atualizar' : 'Criar'} Profissional
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </form>

      <Modal
        open={isModalOpen}
        onBackdropClick={() => setIsModalOpen(false)}
        size='2xl'
      >
        <Card shape="smooth">
          <div className="flex items-center justify-between p-4 md:p-6">
            <p className="font-sans text-lg font-medium text-muted-900 dark:text-white">
              Adicionar Procedimentos
            </p>
            <IconButton
              size="md"
              shape="full"
              onClick={() => {
                setIsModalOpen(false);
              }}
            >
              <Icon icon="lucide:x" className="h-4 w-4" />
            </IconButton>
          </div>
          {id && (
            <ProfessionalItemForm
              professionalId={id}
            />
          )}
          <div className="p-4 md:p-6 ">
            <div className="flex w-full justify-end gap-2">
              <Button
                shape="smooth"
                onClick={() => {
                  setIsModalOpen(false);
                }}
                color={'danger'}
              >
                Fechar
              </Button>
            </div>
          </div>
        </Card>
      </Modal>


    </FormProvider >
  );
}



{/*  */ }
