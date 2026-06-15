import type {
  CreateItemCatalogServiceInputBodyDto,
  UpdateItemCatalogServiceInputBodyDto
} from '@/sdk/health-items/api';

import { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Icon } from '@iconify/react';

import Modal from '@/components/elements/base/modal/Modal';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import { FormSkeleton, ErrorState } from '@/components/elements/base/skeleton';

import { notifyError, notifySuccess } from '@/utils/notify';
import { formatToCurrency, formatCurrencyFloat } from '@/utils/currency';

import ItemCatalogServiceInput from './input/item-catalog-service.input';
import { itemCatalogServiceSchema } from '../../item-catalog-service.schema';
import { useItemCatalogService } from '../../use-item-catalog-service.hook';
import ItemHealthInsuranceForm from '@/modules/health/item-health-insurance/components/form/item-health-insurance.form';

export interface ItemCatalogServiceFormProps {
  id?: string;
  onSuccess?: () => void;
  onClose?: () => void;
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

const ItemCatalogServiceForm = ({
  id,
  onSuccess,
  onClose,
  onDataReceived,
  defaultValues,
}: ItemCatalogServiceFormProps) => {
  const { service, loading, error, findOne, create, update } = useItemCatalogService();
  const [isInsuranceModalOpen, setIsInsuranceModalOpen] = useState(false);
  const [loadingRecord, setLoadingRecord] = useState<boolean>(!!id);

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
      if (!id) {
        setLoadingRecord(false);
        return;
      }

      setLoadingRecord(true);
      try {
        await findOne(id);
      } finally {
        setLoadingRecord(false);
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

      if (id) {
        await update(id, formattedData as UpdateItemCatalogServiceInputBodyDto);
      } else {
        await create(formattedData as CreateItemCatalogServiceInputBodyDto);
      }

      notifySuccess('Procedimento salvo com sucesso!');

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error('Erro ao salvar Procedimento:', err);
      notifyError('Erro ao salvar Procedimento. Por favor, tente novamente.');
    }
  };

  if (loadingRecord) {
    return (
      <Card color="contrast" shape="curved">
        <div className="p-6 md:p-8">
          <FormSkeleton fields={6} className="border-0 bg-transparent p-0 dark:bg-transparent" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card color="contrast" shape="curved">
        <div className="p-6 md:p-8">
          <ErrorState
            title="Erro ao carregar procedimento"
            description="Não foi possível carregar as informações do procedimento. Tente novamente."
            onRetry={() => id && findOne(id)}
          />
          <div className="mt-4 flex justify-end">
            <Button type="button" color="muted" shape="smooth" onClick={() => onClose?.()}>
              Fechar
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <FormProvider {...methods}>
      <Card color="contrast" shape="curved">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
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
              {id ? (
                <IconButton
                  type="button"
                  size="sm"
                  title="Adicionar convênios"
                  onClick={() => setIsInsuranceModalOpen(true)}
                >
                  <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
                </IconButton>
              ) : null}
              <IconButton type="button" size="sm" shape="full" title="Fechar" onClick={() => onClose?.()}>
                <Icon icon="lucide:x" className="h-4 w-4" />
              </IconButton>
            </div>
          </div>

          <div className="max-h-[70vh] overflow-y-auto p-6 md:p-8">
            <ItemCatalogServiceInput />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
            <Button type="button" color="muted" shape="smooth" onClick={() => onClose?.()}>
              Cancelar
            </Button>
            <Button type="submit" color="primary" shape="smooth" loading={loading}>
              {id ? 'Atualizar' : 'Cadastrar'}
            </Button>
          </div>
        </form>
      </Card>

      {id ? (
        <Modal
          open={isInsuranceModalOpen}
          onBackdropClick={() => setIsInsuranceModalOpen(false)}
          size="2xl"
        >
          <Card shape="smooth">
            <div className="flex items-center justify-between p-4 md:p-6">
              <p className="font-sans text-lg font-medium text-muted-900 dark:text-white">
                Adicionar Convênios
              </p>
              <IconButton
                size="md"
                shape="full"
                onClick={() => setIsInsuranceModalOpen(false)}
              >
                <Icon icon="lucide:x" className="h-4 w-4" />
              </IconButton>
            </div>
            <ItemHealthInsuranceForm
              itemCatalogId={service?.id}
              itemId={service?.itemId}
            />
            <div className="p-4 md:p-6">
              <div className="flex w-full justify-end gap-2">
                <Button
                  shape="smooth"
                  onClick={() => setIsInsuranceModalOpen(false)}
                  color="danger"
                >
                  Fechar
                </Button>
              </div>
            </div>
          </Card>
        </Modal>
      ) : null}
    </FormProvider>
  );
};

export default ItemCatalogServiceForm;
