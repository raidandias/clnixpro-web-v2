import type {
  CreateItemCatalogExamInputBodyDto,
  UpdateItemCatalogExamInputBodyDto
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

import ItemCatalogExamInput from './input/item-catalog-exam.input';
import { itemCatalogExamSchema } from '../../item-catalog-exam.schema';
import { useItemCatalogExam } from '../../use-item-catalog-exam.hook';
import ItemHealthInsuranceForm from '@/modules/health/item-health-insurance/components/form/item-health-insurance.form';

export interface ItemCatalogExamFormProps {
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
  typeExam: string;
  protocol: string;
  indications?: string;
  observationForProfessional?: string;
  observationForPatient?: string;
  isModalOpen?: boolean;
}

const ItemCatalogExamForm = ({ id, onSuccess, onDataReceived, defaultValues }: ItemCatalogExamFormProps) => {
  const router = useRouter();
  const { exam, loading, error, findOne, create, update } = useItemCatalogExam();
  const [isModalOpen, setIsModalOpen] = useState(defaultValues?.isModalOpen || false);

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

  useEffect(() => {
    const loadExam = async () => {
      if (id) {
        await findOne(id);
      }
    };

    loadExam();
  }, [findOne, id]);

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

      if (onSuccess) {
        onSuccess();
      } else if (!id) {
        router.push(`/health-items/exam/save?id=${result.id}&openModal=true`);
      }

      setIsModalOpen(true);
    } catch (error) {
      console.error('Erro ao salvar exame:', error);
      notifyError('Erro ao salvar exame');
    }
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  if (error) {
    return <div>Erro ao carregar exame: {error.message}</div>;
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto w-full">
        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <Card color="contrast">
            <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
              <div>
                <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                  {id ? 'Editar Exame' : 'Novo Exame'}
                </h2>
                <p className="text-sm text-muted-400">
                  {id ? 'Atualize as informações do exame' : 'Cadastre um novo exame'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <IconButton type="button" size="sm" onClick={() => setIsModalOpen(true)}>
                  <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
                </IconButton>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <ItemCatalogExamInput />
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
            itemCatalogId={exam?.id}
            itemId={exam?.itemId}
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

export default ItemCatalogExamForm;
