import {
  CreateProfessionalItemInputBodyDtoFormOfPaymentEnum as CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue,
} from '@/sdk/professionals/api';

import type {
  CreateProfessionalItemInputBodyDto,
  FindAllProfessionalItemOutputDto
} from '@/sdk/professionals/api';

import { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Icon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import { notifyError, notifySuccess } from '@/utils/notify';
import { formatToCurrency, formatCurrencyFloat } from '@/utils/currency';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import ScrollableContainer from '@/components/elements/base/scroll/ScrollableContainer';

import ProfessionalItemInput from './input/professional-item.input';
import ProfessionalItemService from '../../professional-item.service';
import { professionalItemSchema } from '../../professional-item.schema';

interface ProfessionalItemFormProps {
  professionalId: string;
}

interface FormData {
  itemId: string;
  itemCatalogId: string;
  formOfPayment: CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue;
  paymentValue: string;
  percentageValue: string;
}

const ProfessionalItemForm = ({ professionalId }: ProfessionalItemFormProps) => {
  const [linkedItems, setLinkedItems] = useState<FindAllProfessionalItemOutputDto['data']>([]);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const methods = useForm<FormData>({
    // paymentValue/percentageValue are conditionally required in the schema, so
    // its inferred type marks them optional and doesn't match FormData exactly.
    resolver: yupResolver(professionalItemSchema) as any,
    mode: 'onChange',
    defaultValues: {
      itemId: '',
      itemCatalogId: '',
      formOfPayment: CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue.Fixed,
      paymentValue: '',
      percentageValue: '',
    }
  });

  const { handleSubmit, reset, watch } = methods;
  const formOfPayment = watch('formOfPayment');

  const loadLinkedItems = async () => {
    try {
      const response = await ProfessionalItemService.findAll({
        page: '1',
        perPage: '100',
        professionalId,
      });
      setLinkedItems(response.data);
    } catch (error) {
      notifyError('Erro ao carregar items vinculados');
    }
  };

  useEffect(() => {
    loadLinkedItems();
  }, [professionalId]);

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      const payload: CreateProfessionalItemInputBodyDto = {
        professionalId,
        itemId: data.itemId,
        itemCatalogId: data.itemCatalogId,
        formOfPayment: data.formOfPayment,
        valuePayment: data.formOfPayment === CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue.Fixed ? formatCurrencyFloat(data.paymentValue).toString() : '0.0',
        percentageValue: data.formOfPayment === CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue.Percentage ? formatCurrencyFloat(data.percentageValue).toString() : '0.0',
        paymentAt: new Date().toISOString(),
      };

      await ProfessionalItemService.create(payload);
      notifySuccess('Item vinculado com sucesso');
      reset();
      loadLinkedItems();
    } catch (error) {
      notifyError('Erro ao vincular item');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeleting(id);
      await ProfessionalItemService.delete(id);
      notifySuccess('Item removido com sucesso');
      loadLinkedItems();
    } catch (error) {
      notifyError('Erro ao remover item');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card className="p-6">
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <ProfessionalItemInput />
              </div>
              <IconButton
                type="submit"
                loading={loading}
                title="Adicionar"
              >
                <Icon icon="material-symbols:add" className="w-5 h-5" />
              </IconButton>
            </div>
          </Card>
        </form>

        <Card className="mt-6">
          <ScrollableContainer>
            <table className="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Item</th>
                  <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Tipo</th>
                  <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Valor</th>
                  <th className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {linkedItems.map((item) => (
                  <tr key={item.id}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                      {item.itemCatalogs[0].name} - {formatToCurrency(Number(item.itemCatalogs[0].costPrice))}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {item.formOfPayment === CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue.Fixed ? 'Valor Fixo' : 'Percentual'}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {item.formOfPayment === CreateProfessionalItemInputBodyDtoFormOfPaymentEnumValue.Fixed
                        ? formatToCurrency(Number(item.valuePayment))
                        : `${item.percentageValue}%`
                      }
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                      <IconButton
                        type="button"
                        // variant="ghost"
                        loading={deleting === item.id}
                        title="Remover"
                        onClick={() => handleDelete(item.id)}
                      ><Icon icon="material-symbols:delete-outline" className="w-5 h-5 text-red-600" /></IconButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollableContainer>
        </Card>
      </div>
    </FormProvider>
  );
};

export default ProfessionalItemForm;
