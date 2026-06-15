import type {
  CreateItemCatalogProductInputBodyDto,
  UpdateItemCatalogProductInputBodyDto
} from '@/sdk/health-items/api';

import { useEffect, useCallback, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Icon } from '@iconify/react';

import Modal from '@/components/elements/base/modal/Modal';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import { FormSkeleton, ErrorState } from '@/components/elements/base/skeleton';

import { formatDate } from '@/utils/date';
import { notifyError, notifySuccess } from '@/utils/notify';
import { formatToCurrency, formatCurrencyFloat } from '@/utils/currency';

import ItemProductInput from './input/item-catalog-product.Input';
import { itemProductSchema } from '../../item-catalog-product.schema';
import { useItemCatalogProduct } from '../../use-item-catalog-product.hook';
import ItemHealthInsuranceForm from '@/modules/health/item-health-insurance/components/form/item-health-insurance.form';

export interface ItemProductFormProps {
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
  manufacturer: string;
  expiryAt: string;
}

const ItemProductForm = ({ id, onSuccess, onClose, onDataReceived, defaultValues }: ItemProductFormProps) => {
  const { product, loading, error, findOne, create, update } = useItemCatalogProduct();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const methods = useForm<FormData>({
    resolver: yupResolver(itemProductSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      title: '',
      description: '',
      manufacturer: '',
      price: '',
      costPrice: '',
      expiryAt: '',
      ...defaultValues
    }
  });

  const { reset, handleSubmit, formState } = methods;

  useEffect(() => {
    if (id) {
      findOne(id);
    }
  }, [id, findOne]);

  useEffect(() => {
    if (product && !formState.isDirty) {
      if (onDataReceived) {
        onDataReceived(product);
      }

      const formattedDate = product.expiryAt ? formatDate(new Date(product.expiryAt), 'dd/mm/yyyy') : '';

      reset({
        name: product.name,
        title: product.title,
        description: product.description || '',
        manufacturer: product.manufacturer,
        price: formatToCurrency(Number(product.price), 'BRL'),
        costPrice: formatToCurrency(Number(product.costPrice), 'BRL'),
        expiryAt: formattedDate
      });
    }
  }, [product, formState.isDirty, reset, onDataReceived]);

  const onSubmit = useCallback(async (data: FormData) => {
    try {
      const formattedData = {
        ...data,
        price: formatCurrencyFloat(data.price),
        costPrice: formatCurrencyFloat(data.costPrice),
        expiryAt: formatDate(data.expiryAt, 'yyyy-mm-dd')
      };

      if (id) {
        await update(id, formattedData as UpdateItemCatalogProductInputBodyDto);
      } else {
        await create(formattedData as CreateItemCatalogProductInputBodyDto);
      }

      notifySuccess('Produto salvo com sucesso!');

      if (onSuccess) {
        onSuccess();
      }
    } catch (error: any) {
      notifyError(error?.message || 'Erro ao salvar produto');
    }
  }, [id, create, update, onSuccess]);

  // Em modo edicao, enquanto carrega o registro mostra o skeleton do formulario.
  const isLoadingRecord = !!id && loading && !product;
  // Erro ao carregar o registro (somente em edicao, antes de termos dados).
  const isLoadErrorRecord = !!id && !!error && !product;

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto w-full">
        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <Card color="contrast">
            <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
              <div>
                <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                  {id ? 'Editar Produto' : 'Novo Produto'}
                </h2>
                <p className="text-sm text-muted-400">
                  {id ? 'Atualize as informações do produto' : 'Cadastre um novo produto'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {id ? (
                  <IconButton
                    type="button"
                    size="sm"
                    title="Convênios"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
                  </IconButton>
                ) : null}
                {onClose ? (
                  <IconButton
                    type="button"
                    size="sm"
                    shape="full"
                    title="Fechar"
                    onClick={onClose}
                  >
                    <Icon icon="lucide:x" className="h-4 w-4" />
                  </IconButton>
                ) : null}
              </div>
            </div>

            {isLoadErrorRecord ? (
              <div className="p-6 md:p-8">
                <ErrorState
                  title="Erro ao carregar produto"
                  description="Não foi possível obter as informações deste produto. Tente novamente."
                  onRetry={() => id && findOne(id)}
                />
              </div>
            ) : isLoadingRecord ? (
              <div className="p-6 md:p-8">
                <FormSkeleton fields={5} className="!border-0 !bg-transparent !p-0 dark:!bg-transparent" />
              </div>
            ) : (
              <>
                <div className="p-6 md:p-8">
                  <ItemProductInput />
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
                  {onClose ? (
                    <Button
                      type="button"
                      variant="outlined"
                      color="muted"
                      onClick={onClose}
                    >
                      Cancelar
                    </Button>
                  ) : null}
                  <Button type="submit" color="primary" loading={loading}>
                    {id ? 'Atualizar' : 'Cadastrar'}
                  </Button>
                </div>
              </>
            )}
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
            itemCatalogId={product?.id}
            itemId={product?.itemId}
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

export default ItemProductForm;
