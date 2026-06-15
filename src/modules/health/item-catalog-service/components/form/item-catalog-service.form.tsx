import type {
  CreateItemCatalogServiceInputBodyDto,
  UpdateItemCatalogServiceInputBodyDto
} from '@/sdk/health-items/api';

import { useEffect, useCallback, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/router';
import { Icon } from '@iconify/react';

import Modal from '@/components/elements/base/modal/Modal';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';

import { notifyError, notifySuccess } from '@/utils/notify';
import { formatToCurrency, formatCurrencyFloat } from '@/utils/currency';

import ItemCatalogServiceInput from './input/item-catalog-service.input';
import { itemCatalogServiceSchema } from '../../item-catalog-service.schema';
import { useItemCatalogService } from '../../use-item-catalog-service.hook';
import ItemHealthInsuranceForm from '@/modules/health/item-health-insurance/components/form/item-health-insurance.form';

export interface ItemCatalogServiceFormProps {
  id?: string;
  onSuccess?: () => void;
  onDataReceived?: (data: any) => void;
  defaultValues?: Partial<FormData>;
}

interface FormData {
  name: string;
  title: string;
  description: string;
  price: string;
  costPrice: string;
  flagBenefit: boolean;
  duration: number;
  bodyMembers: string;
  observationForProfessional?: string;
  observationForPatient?: string;
  isModalOpen?: boolean;
}

const ItemCatalogServiceForm = ({ id, onSuccess, onDataReceived, defaultValues }: ItemCatalogServiceFormProps) => {
  const router = useRouter();
  const { service, loading, error, findOne, create, update } = useItemCatalogService();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const methods = useForm<FormData>({
    resolver: yupResolver(itemCatalogServiceSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      title: '',
      description: '',
      price: '',
      costPrice: '',
      flagBenefit: false,
      duration: 0,
      bodyMembers: '',
      observationForProfessional: '',
      observationForPatient: '',
      ...defaultValues,
    },
  });

  const { reset, handleSubmit } = methods;

  useEffect(() => {
    const loadService = async () => {
      if (id) {
        await findOne(id);
      }
    };

    loadService();
  }, [findOne, id]);

  useEffect(() => {
    if (service) {
      reset({
        name: service.name,
        title: service.title,
        description: service.description,
        price: formatToCurrency(Number(service.price)),
        costPrice: formatToCurrency(Number(service.costPrice)),
        flagBenefit: service.flagBenefit,
        duration: service.duration !== undefined ? service.duration : 0,
        bodyMembers: service.bodyMembers,
        observationForProfessional: service.observationForProfessional,
        observationForPatient: service.observationForPatient,
      });

      if (onDataReceived) {
        onDataReceived(service);
      }
    }
  }, [service, reset, onDataReceived]);

  const onSubmit = async (data: FormData) => {
    try {
      const formattedData = {
        ...data,
        price: formatCurrencyFloat(data.price),
        costPrice: formatCurrencyFloat(data.costPrice),
      };

      let result;
      if (id) {
        result = await update(id, formattedData as UpdateItemCatalogServiceInputBodyDto);
      } else {
        result = await create(formattedData as CreateItemCatalogServiceInputBodyDto);
        router.push(`/health-items/service/save?id=${result.id}`);
        setIsModalOpen(true);
      }

      notifySuccess('Procedimento salvo com sucesso!');

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Erro ao salvar Procedimento:', error);
      notifyError('Erro ao salvar Procedimento. Por favor, tente novamente.');
    }
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  if (error) {
    return <div>Erro ao carregar serviço: {error.message}</div>;
  }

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

            <div className="p-6 md:p-8">
              <ItemCatalogServiceInput />
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
              <Button type="submit" loading={loading}>
                {id ? 'Atualizar' : 'Cadastrar'}
              </Button>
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
              Adicionar Convênios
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
          <ItemHealthInsuranceForm
            itemCatalogId={service?.id}
            itemId={service?.itemId}
          />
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
    </FormProvider>
  );
};

export default ItemCatalogServiceForm;
