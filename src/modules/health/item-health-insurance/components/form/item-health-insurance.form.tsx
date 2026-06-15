import type {
  CreateItemHealthInsuranceInputBodyDto,
  FindAllItemHealthInsuranceOutputDto
} from '@/sdk/health-items/api';

import { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import { notifyError, notifySuccess } from '@/utils/notify';
import { formatToCurrency, formatCurrencyFloat } from '@/utils/currency';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import ScrollableContainer from '@/components/elements/base/scroll/ScrollableContainer';

import ItemHealthInsuranceInput from './input/item-health-insurance.input';
import ItemHealthInsuranceService from '../../item-health-insurance.service';
import { itemHealthInsuranceSchema } from '../../item-health-insurance.schema';

export interface ItemHealthInsuranceFormProps {
  itemId?: string;
  itemCatalogId?: string;
}

interface FormData {
  healthInsuranceId: string;
  paymentValue: string;
}

const ItemHealthInsuranceForm = ({ itemId = undefined, itemCatalogId = undefined }: ItemHealthInsuranceFormProps) => {
  const [linkedInsurances, setLinkedInsurances] = useState<FindAllItemHealthInsuranceOutputDto['data']>([]);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const methods = useForm<FormData>({
    resolver: yupResolver(itemHealthInsuranceSchema),
    mode: 'onChange',
    defaultValues: {
      healthInsuranceId: '',
      paymentValue: '',
    }
  });

  const { handleSubmit, reset } = methods;

  const loadLinkedInsurances = async () => {
    try {
      const response = await ItemHealthInsuranceService.findAll({
        page: '1',
        perPage: '100',
        itemId,
        itemCatalogId
      });
      setLinkedInsurances(response.data);
    } catch (error) {
      notifyError('Erro ao carregar convênios vinculados');
    }
  };

  useEffect(() => {
    loadLinkedInsurances();
  }, [itemId, itemCatalogId]);

  const onSubmit = async (data: FormData) => {
    if (!itemId || !itemCatalogId) {
      return;
    }

    try {
      setLoading(true);
      const payload: CreateItemHealthInsuranceInputBodyDto = {
        itemId,
        itemCatalogId,
        healthInsuranceId: data.healthInsuranceId,
        paymentValue: formatCurrencyFloat(data.paymentValue),
      };

      await ItemHealthInsuranceService.create({ data: [payload] });
      notifySuccess('Convênio vinculado com sucesso');
      reset();
      loadLinkedInsurances();
    } catch (error) {
      notifyError('Erro ao vincular convênio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {itemId && itemCatalogId && (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Card className="p-6">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <ItemHealthInsuranceInput />
                </div>
                <IconButton
                  type="submit"
                  variant="solid"
                  shape="rounded"
                  color="success"
                  loading={loading}
                >
                  <Icon icon="ph:plus-duotone" className="w-5 h-5" />
                </IconButton>
              </div>
            </Card>
          </form>
        )}

        {(itemId && itemCatalogId) && linkedInsurances.length > 0 && (
          <div className="space-y-4">
            <ScrollableContainer maxHeight={350}>
              {linkedInsurances.map((insurance) => (
                <Card key={insurance.id} className="p-6 mt-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 font-sans text-sm text-muted-500 dark:text-muted-400">
                      <Icon color='success' icon="ph:heart-duotone" className="w-5 h-5" />
                      <div className="flex flex-col">
                        <span className="font-medium">{insurance.healthInsurance.name}</span>
                        <span className="">{formatToCurrency(insurance.paymentValue)}</span>
                      </div>
                    </div>
                    <IconButton
                      variant="pastel"
                      shape="curved"
                      color={'danger'}
                      size="sm"
                      loading={deleting === insurance.id}
                      onClick={async () => {
                        try {
                          setDeleting(insurance.id);
                          await ItemHealthInsuranceService.delete(insurance.id);
                          notifySuccess('Vinculo deletado com sucesso');
                          loadLinkedInsurances();
                        } catch (error) {
                          notifyError('Erro ao deletar vinculo');
                        } finally {
                          setDeleting(null);
                        }
                      }}
                    >
                      <Icon icon="ph:trash-duotone" className="w-5 h-5 text-destructive" />
                    </IconButton>
                  </div>
                </Card>
              ))}
            </ScrollableContainer>
          </div>
        )}

        {(!itemId || !itemCatalogId) && (
          <div className="mx-auto w-full max-w-xs text-center">
            <div className="mx-auto mb-2 h-16 w-16 flex items-center justify-center rounded-full bg-warning-500/20">
              <Icon icon="lucide:alert-circle" className="h-8 w-8 text-warning-500" />
            </div>
            <h5 className="font-sans text-lg font-light text-muted-900 dark:text-white">
              Vinculo de convênios
            </h5>
            <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
              Adicione um convênio ao item para poder vincular um valor de pagamento.
            </p>
          </div>
        )}
      </div>
    </FormProvider>
  );
};

export default ItemHealthInsuranceForm;
