import type {
  CreateItemCatalogExamInputBodyDto,
  UpdateItemCatalogExamInputBodyDto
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

import ItemCatalogExamInput from './input/item-catalog-exam.input';
import { itemCatalogExamSchema } from '../../item-catalog-exam.schema';
import { useItemCatalogExam } from '../../use-item-catalog-exam.hook';
import ItemHealthInsuranceForm from '@/modules/health/item-health-insurance/components/form/item-health-insurance.form';

export interface ItemCatalogExamFormProps {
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
  typeExam: string;
  protocol: string;
  indications?: string;
  observationForProfessional?: string;
  observationForPatient?: string;
  isModalOpen?: boolean;
}

const ItemCatalogExamForm = ({ id, onSuccess, onClose, onDataReceived, defaultValues }: ItemCatalogExamFormProps) => {
  const { exam, loading, error, findOne, create, update } = useItemCatalogExam();
  const [isInsuranceModalOpen, setIsInsuranceModalOpen] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const methods = useForm<FormData>({
    resolver: yupResolver(itemCatalogExamSchema),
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
      typeExam: '',
      protocol: '',
      indications: '',
      observationForProfessional: '',
      observationForPatient: '',
      ...defaultValues,
    },
  });

  const { reset, handleSubmit } = methods;

  const loadExam = async (examId: string) => {
    setLoadFailed(false);
    try {
      await findOne(examId);
    } catch (err) {
      setLoadFailed(true);
    }
  };

  useEffect(() => {
    if (id) {
      loadExam(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (exam) {
      reset({
        name: exam.name,
        title: exam.title,
        description: exam.description,
        price: formatToCurrency(exam.price),
        costPrice: formatToCurrency(exam.costPrice),
        flagBenefit: exam.flagBenefit,
        duration: exam.duration,
        bodyMembers: exam.bodyMembers,
        typeExam: exam.typeExam,
        protocol: exam.protocol,
        indications: exam.indications,
        observationForProfessional: exam.observationForProfessional,
        observationForPatient: exam.observationForPatient,
      });

      if (onDataReceived) {
        onDataReceived(exam);
      }
    }
  }, [exam, reset, onDataReceived]);

  const onSubmit = async (data: FormData) => {
    try {
      const formattedData = {
        ...data,
        price: formatCurrencyFloat(data.price),
        costPrice: formatCurrencyFloat(data.costPrice),
        duration: parseInt(data.duration.toString(), 10)
      };

      const result = id
        ? await update(id, formattedData as UpdateItemCatalogExamInputBodyDto)
        : await create(formattedData as CreateItemCatalogExamInputBodyDto);

      if (onDataReceived) {
        onDataReceived(result);
      }

      notifySuccess(id ? 'Exame atualizado com sucesso' : 'Exame cadastrado com sucesso');

      onSuccess?.();
    } catch (error) {
      console.error('Erro ao salvar exame:', error);
      notifyError('Erro ao salvar exame');
    }
  };

  // Loading state while fetching the record in edit mode.
  if (id && loading && !exam && !loadFailed) {
    return (
      <Card color="contrast" shape="smooth">
        <div className="p-6 md:p-8">
          <FormSkeleton fields={6} className="!border-0 !bg-transparent !p-0 dark:!bg-transparent" />
        </div>
      </Card>
    );
  }

  // Error state with retry when the record could not be loaded.
  if (id && (error || loadFailed) && !exam) {
    return (
      <Card color="contrast" shape="smooth">
        <div className="p-6 md:p-8">
          <ErrorState
            title="Erro ao carregar exame"
            description={error?.message ?? 'Nao foi possivel carregar as informacoes do exame.'}
            onRetry={() => loadExam(id)}
          />
          <div className="mt-4 flex justify-end">
            <Button type="button" color="default" shape="smooth" onClick={() => onClose?.()}>
              Fechar
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto w-full">
        <Card color="contrast" shape="smooth">
          <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
            <div>
              <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                {id ? 'Editar Exame' : 'Novo Exame'}
              </h2>
              <p className="text-sm text-muted-400">
                {id ? 'Atualize as informacoes do exame' : 'Cadastre um novo exame'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {id ? (
                <IconButton
                  type="button"
                  size="sm"
                  title="Adicionar convenios"
                  onClick={() => setIsInsuranceModalOpen(true)}
                >
                  <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
                </IconButton>
              ) : null}
              <IconButton
                type="button"
                size="sm"
                shape="full"
                title="Fechar"
                onClick={() => onClose?.()}
              >
                <Icon icon="lucide:x" className="h-4 w-4" />
              </IconButton>
            </div>
          </div>

          <div className="max-h-[65vh] overflow-y-auto p-6 md:p-8">
            <ItemCatalogExamInput />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
            <Button type="button" color="default" shape="smooth" onClick={() => onClose?.()}>
              Cancelar
            </Button>
            <Button type="submit" color="primary" shape="smooth" loading={loading}>
              {id ? 'Atualizar' : 'Cadastrar'}
            </Button>
          </div>
        </Card>
      </form>

      <Modal
        open={isInsuranceModalOpen}
        onBackdropClick={() => setIsInsuranceModalOpen(false)}
        size="2xl"
      >
        <Card shape="smooth">
          <div className="flex items-center justify-between p-4 md:p-6">
            <p className="font-sans text-lg font-medium text-muted-900 dark:text-white">
              Adicionar Convenios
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
            itemCatalogId={exam?.id}
            itemId={exam?.itemId}
          />
          <div className="p-4 md:p-6 ">
            <div className="flex w-full justify-end gap-2">
              <Button
                shape="smooth"
                onClick={() => setIsInsuranceModalOpen(false)}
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

export default ItemCatalogExamForm;
